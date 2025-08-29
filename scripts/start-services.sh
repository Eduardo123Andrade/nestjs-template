#!/bin/bash

echo "Starting file server and database..."
docker-compose up -d

echo "Waiting for services to be ready..."
sleep 5

echo "Services started successfully!"
echo "File server: http://localhost:9000"
echo "Database: localhost:5432"