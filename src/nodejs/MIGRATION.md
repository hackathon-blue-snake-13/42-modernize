# Modernized School Accounting System

## Overview
This is a modernized version of the legacy COBOL accounting system, now implemented in **Node.js** with improved functionality and maintainability.

## Migration Summary

### What Changed
- **Language**: COBOL → JavaScript (Node.js)
- **Architecture**: Modular class-based design instead of procedural with CALL statements
- **Data Management**: In-memory storage with structured balance management
- **User Interface**: Improved console-based menu system
- **Code Quality**: Added JSDoc comments, error handling, and input validation

### Key Improvements

1. **Readability**: JavaScript is more modern and easier for current IT staff to maintain
2. **Performance**: Node.js is faster than legacy COBOL runtime
3. **Extensibility**: Easy to add features like:
   - Database integration (SQLite, PostgreSQL, MongoDB)
   - REST API endpoints
   - Web UI with Express.js
   - Transaction logging and reporting
   - User authentication

4. **Error Handling**: Better validation for user inputs
5. **Testing**: JavaScript has robust testing frameworks available

### Features
- View current account balance
- Credit accounts (add funds)
- Debit accounts (withdraw funds) with insufficient funds protection
- Interactive menu-driven interface

### How to Run

```bash
# Navigate to the nodejs directory
cd src/nodejs

# Install dependencies (optional, this project has no external deps)
npm install

# Run the application
npm start
```

### File Mapping (COBOL → Node.js)

| COBOL File | Node.js Equivalent | Functionality |
|-----------|-------------------|--------------|
| `main.cob` | `accountManager.js` (displayMenu, run) | Main menu and program loop |
| `data.cob` | `accountManager.js` (balance property) | Account balance storage |
| `operations.cob` | `accountManager.js` (methods) | Credit/Debit operations |

### Future Enhancements
- [ ] Add database persistence
- [ ] Create REST API for integration with other systems
- [ ] Add transaction history/audit logging
- [ ] Build web-based UI
- [ ] Add multi-account support
- [ ] Implement user authentication

---
**Migration Date**: 2026-12-08  
**Original Tech**: COBOL (1990s)  
**New Tech**: Node.js 18+
