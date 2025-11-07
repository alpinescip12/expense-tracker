package models

import "time"

// Transaction represents a single expense or income entry in the tracker.
type Transaction struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
	Date      time.Time `json:"date" binding:"required"`
	Amount    float64   `json:"amount" binding:"required"`
	Category  string    `json:"category" binding:"required"`
	Type      string    `json:"type" binding:"required,oneof=income expense"`
	Notes     string    `json:"notes"`
}

