package controllers

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"

	"expense-tracker-backend/config"
	"expense-tracker-backend/models"
)

// TransactionController bundles handlers for transaction operations.
type TransactionController struct{}

type transactionInput struct {
	Date     string  `json:"date" binding:"required"`
	Amount   float64 `json:"amount" binding:"required"`
	Category string  `json:"category" binding:"required"`
	Type     string  `json:"type" binding:"required,oneof=income expense"`
	Notes    string  `json:"notes"`
}

// GetTransactions returns a filtered list of transactions with aggregate totals.
func (TransactionController) GetTransactions(c *gin.Context) {
	db := config.GetDB()
	var transactions []models.Transaction

	query := db.Model(&models.Transaction{})

	if start := c.Query("startDate"); start != "" {
		if startTime, err := parseDate(start); err == nil {
			query = query.Where("date >= ?", startTime)
		} else {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid startDate format"})
			return
		}
	}

	if end := c.Query("endDate"); end != "" {
		if endTime, err := parseDate(end); err == nil {
			query = query.Where("date <= ?", endTime)
		} else {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid endDate format"})
			return
		}
	}

	if category := c.Query("category"); category != "" {
		query = query.Where("category = ?", category)
	}

	if txType := c.Query("type"); txType != "" {
		if txType != "income" && txType != "expense" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "type must be 'income' or 'expense'"})
			return
		}
		query = query.Where("type = ?", txType)
	}

	if err := query.Order("date desc").Find(&transactions).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch transactions"})
		return
	}

	var totalIncome, totalExpense float64
	for _, tx := range transactions {
		if tx.Type == "income" {
			totalIncome += tx.Amount
		} else if tx.Type == "expense" {
			totalExpense += tx.Amount
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"transactions":  transactions,
		"totalIncome":  totalIncome,
		"totalExpense": totalExpense,
		"balance":      totalIncome - totalExpense,
	})
}

// CreateTransaction adds a new transaction record.
func (TransactionController) CreateTransaction(c *gin.Context) {
	var input transactionInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	parsedDate, err := parseDate(input.Date)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid date format"})
		return
	}

	transaction := models.Transaction{
		Date:     parsedDate,
		Amount:   input.Amount,
		Category: input.Category,
		Type:     input.Type,
		Notes:    input.Notes,
	}

	db := config.GetDB()
	if err := db.Create(&transaction).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to create transaction"})
		return
	}

	c.JSON(http.StatusCreated, transaction)
}

// UpdateTransaction updates an existing transaction by ID.
func (TransactionController) UpdateTransaction(c *gin.Context) {
	id := c.Param("id")

	var input transactionInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	parsedDate, err := parseDate(input.Date)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid date format"})
		return
	}

	db := config.GetDB()
	var transaction models.Transaction
	if err := db.First(&transaction, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "transaction not found"})
		return
	}

	transaction.Date = parsedDate
	transaction.Amount = input.Amount
	transaction.Category = input.Category
	transaction.Type = input.Type
	transaction.Notes = input.Notes

	if err := db.Save(&transaction).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update transaction"})
		return
	}

	c.JSON(http.StatusOK, transaction)
}

// DeleteTransaction removes a transaction by ID.
func (TransactionController) DeleteTransaction(c *gin.Context) {
	id := c.Param("id")

	db := config.GetDB()
	if err := db.Delete(&models.Transaction{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to delete transaction"})
		return
	}

	c.Status(http.StatusNoContent)
}

func parseDate(value string) (time.Time, error) {
	layouts := []string{time.RFC3339, "2006-01-02"}
	var err error
	for _, layout := range layouts {
		var parsed time.Time
		parsed, err = time.Parse(layout, value)
		if err == nil {
			return parsed, nil
		}
	}
	return time.Time{}, err
}

