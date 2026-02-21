# Error Handling Architecture

This project uses Express middleware for centralized error handling instead of try-catch blocks in controllers.

## Benefits

1. **Cleaner Code**: Controllers focus on business logic without error handling clutter
2. **Consistency**: All errors handled uniformly across the application
3. **Maintainability**: Single place to modify error handling behavior
4. **Separation of Concerns**: Error handling logic separated from business logic

## Implementation

### 1. Async Handler Wrapper

Located in `src/utils/asyncHandler.js`:

```javascript
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
```

This wrapper catches any errors from async functions and passes them to the error middleware.

### 2. Error Handler Middleware

Located in `src/middleware/errorHandler.js`:

```javascript
const errorHandler = (err, req, res, next) => {
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }
  
  // Handle other errors...
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal server error'
  });
};
```

### 3. Route Configuration

Routes wrap async handlers:

```javascript
router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
```

### 4. Controller Implementation

Controllers are clean without try-catch:

```javascript
const register = async (req, res, next) => {
  const { email, password, name, role } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Required fields missing' });
  }
  
  // Business logic...
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // No try-catch needed - asyncHandler catches errors
};
```

## Error Flow

1. **Async Error Occurs**: Error thrown in controller
2. **AsyncHandler Catches**: Wrapper catches the promise rejection
3. **Pass to Next**: Error passed to `next(error)`
4. **Error Middleware**: Centralized handler processes the error
5. **Response Sent**: Appropriate error response sent to client

## Error Types Handled

- **JWT Errors**: Invalid or expired tokens (401)
- **Validation Errors**: Missing or invalid input (400)
- **Not Found**: Resource not found (404)
- **Forbidden**: Insufficient permissions (403)
- **Server Errors**: Unexpected errors (500)

## Example Error Responses

### Invalid Token
```json
{
  "error": "Invalid token"
}
```

### Validation Error
```json
{
  "error": "Email, password, and name are required"
}
```

### Not Found
```json
{
  "error": "Event not found"
}
```

### Forbidden
```json
{
  "error": "Access denied. Organizer role required"
}
```

## Testing

All error scenarios are tested in the test suite:
- Authentication failures
- Authorization failures
- Validation errors
- Not found errors

Run tests with:
```bash
npm run test
```

## Best Practices

1. **Don't use try-catch in controllers**: Let asyncHandler catch errors
2. **Return early for validation**: Check inputs and return error responses
3. **Use appropriate status codes**: 400, 401, 403, 404, 500
4. **Provide clear error messages**: Help clients understand what went wrong
5. **Log errors**: Error middleware logs all errors for debugging

## Adding New Error Types

To handle new error types, update `src/middleware/errorHandler.js`:

```javascript
if (err.name === 'YourCustomError') {
  return res.status(400).json({ error: 'Custom error message' });
}
```

## Security Considerations

- Never expose stack traces in production
- Don't leak sensitive information in error messages
- Log detailed errors server-side for debugging
- Send generic messages to clients
