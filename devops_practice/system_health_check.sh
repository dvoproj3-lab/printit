#!/bin/bash

CURRENT_DATE=$(date)
CHECK_DISK=$(df -h)

echo "Date and Time: $CURRENT_DATE"
echo "Disk Usage:"
echo "$CHECK_DISK"

for TOOL in git python3 docker curl node
do
if command -v "$TOOL" > /dev/null 2>&1
then
echo "$TOOL is installed"
else
echo "$TOOL is not installed"
fi
done

read -p "Enter the directory name: " DIR_NAME

if [ -d "$DIR_NAME" ]
then
echo "Directory exists!"
else
echo "Directory does not exist!"
fi


