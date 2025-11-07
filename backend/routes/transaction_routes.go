package routes

import (
	"github.com/gin-gonic/gin"

	"expense-tracker-backend/controllers"
)

// RegisterTransactionRoutes attaches transaction handlers to the router.
func RegisterTransactionRoutes(router *gin.Engine) {
	controller := controllers.TransactionController{}

	transactions := router.Group("/api/transactions")
	{
		transactions.GET("", controller.GetTransactions)
		transactions.POST("", controller.CreateTransaction)
		transactions.PUT(":id", controller.UpdateTransaction)
		transactions.DELETE(":id", controller.DeleteTransaction)
	}
}

