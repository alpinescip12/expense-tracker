package main

import (
	"log"
	"os"
	"path/filepath"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"

	"expense-tracker-backend/config"
	"expense-tracker-backend/models"
	"expense-tracker-backend/routes"
)

func main() {
	router := gin.Default()

	router.Use(cors.New(cors.Config{
		AllowOrigins: []string{
			"http://localhost:3000",
			"http://127.0.0.1:3000",
		},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	dbPath := filepath.Join("data", "expense-tracker.db")
	if err := os.MkdirAll(filepath.Dir(dbPath), 0o755); err != nil {
		log.Fatalf("failed to prepare database directory: %v", err)
	}

	config.ConnectDatabase(dbPath, &models.Transaction{})

	routes.RegisterTransactionRoutes(router)

	if err := router.Run(":9876"); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}
