# Notification System Design

## Architecture

Frontend: React + Vite

## Folder Structure

- components
- pages
- services
- middleware
- hooks
- utils

## Logging Middleware

A reusable logger function:

Log(stack, level, package, message)

Parameters:
- stack: frontend
- level: debug/info/warn/error/fatal
- package: component/page/api/state/hook/style/auth/config/middleware/utils
- message: descriptive log message

## Usage

The logger is integrated into React components and pages to capture application events and errors.