const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    // 1. Get the Authorization header (check both standard and lowercase versions)
    const authHeader = req.headers.authorization || req.header('Authorization');

    // 2. Check if the header exists and starts with 'Bearer'
    if (authHeader && authHeader.startsWith('Bearer')) {
        try {
            // 3. Extract the actual token (strip the word 'Bearer ')
            token = authHeader.split(' ')[1];

            // 4. Verify the token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // 5. Attach user payload to the request
            req.user = decoded; 
            
            next();
        } catch (err) {
            console.error("JWT Error:", err.message); // This helps you see why it failed in terminal
            return res.status(401).json({ message: "Token is not valid" });
        }
    } else {
        // Fallback for raw tokens (if you are sending them without Bearer prefix)
        token = authHeader;
        
        if (!token) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        } catch (err) {
            return res.status(401).json({ message: "Token is not valid" });
        }
    }
};

module.exports = { protect };