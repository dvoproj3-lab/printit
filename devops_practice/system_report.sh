#!/bin/bash

PROJECT_NAME="Printit"

CURRENT_DATE=$(date)
CURRENT_DIR=$(pwd)
CURRENT_USER=$(whoami)
DISK_USAGE=$(df -h)

echo "============ System Report ============"
echo "Project: $PROJECT_NAME"
echo "Date: $CURRENT_DATE"
echo "User: $CURRENT_USER"
echo "Directory: $CURRENT_DIR"
echo "Disk Usage"
echo "$DISK_USAGE"
echo "======================================="

echo "Testing git reset"
