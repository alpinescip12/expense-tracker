package config

import (
	"log"
	"sync"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

var (
	DB   *gorm.DB
	once sync.Once
)

// ConnectDatabase initializes the SQLite database connection and runs auto migrations.
func ConnectDatabase(databasePath string, models ...interface{}) *gorm.DB {
	once.Do(func() {
		db, err := gorm.Open(sqlite.Open(databasePath), &gorm.Config{})
		if err != nil {
			log.Fatalf("failed to connect to database: %v", err)
		}

		if err := db.AutoMigrate(models...); err != nil {
			log.Fatalf("failed to migrate database: %v", err)
		}

		DB = db
	})

	return DB
}

// GetDB returns the initialized database instance.
func GetDB() *gorm.DB {
	if DB == nil {
		log.Fatal("database connection has not been initialized")
	}

	return DB
}

