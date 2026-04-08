const { getPool } = require("../db/db.config");

// Get all users
const getUsers = async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                UserID,
                FullName,
                Email,
                Role,
                FORMAT(CreatedAt, 'yyyy-MM-dd HH:mm:ss') as CreatedAt
            FROM Users 
            ORDER BY UserID
        `);
        
        res.status(200).json({
            success: true,
            count: result.recordset.length,
            data: result.recordset
        });
    } catch (error) {
        console.error('Error in getUsers:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: error.message
        });
    }
};

// Get single user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await getPool();
        const result = await pool.request()
            .input('UserID', id)
            .query('SELECT * FROM Users WHERE UserID = @UserID');
        
        if (result.recordset.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: result.recordset[0]
        });
    } catch (error) {
        console.error('Error in getUserById:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user',
            error: error.message
        });
    }
};

// Get sales summary with product breakdown
const getSalesSummary = async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                ProductName,
                SUM(Quantity) AS TotalQuantity,
                SUM(Quantity * Price) AS TotalRevenue,
                COUNT(DISTINCT SaleID) AS NumberOfTransactions
            FROM Sales
            GROUP BY ProductName
            ORDER BY TotalRevenue DESC
        `);
        
        // Calculate total overall
        const totalRevenue = result.recordset.reduce((sum, item) => sum + item.TotalRevenue, 0);
        const totalQuantity = result.recordset.reduce((sum, item) => sum + item.TotalQuantity, 0);
        
        res.status(200).json({
            success: true,
            summary: {
                totalRevenue: totalRevenue,
                totalQuantity: totalQuantity,
                totalProducts: result.recordset.length
            },
            data: result.recordset
        });
    } catch (error) {
        console.error('Error in getSalesSummary:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sales summary',
            error: error.message
        });
    }
};

const getSalesTimeline = async (req, res) => {
    try {
        const { days = 30 } = req.query; // Last 30 days by default
        const pool = await getPool();
        const result = await pool.request()
            .input('Days', parseInt(days))
            .query(`
                SELECT 
                    FORMAT(SaleDate, 'yyyy-MM-dd') as SaleDate,
                    SUM(Quantity * Price) AS DailyRevenue,
                    SUM(Quantity) AS TotalQuantity,
                    COUNT(DISTINCT SaleID) AS TransactionCount
                FROM Sales
                WHERE SaleDate >= DATEADD(day, -@Days, GETDATE())
                GROUP BY SaleDate
                ORDER BY SaleDate DESC
            `);
        
        res.status(200).json({
            success: true,
            period: `Last ${days} days`,
            data: result.recordset
        });
    } catch (error) {
        console.error('Error in getSalesTimeline:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sales timeline',
            error: error.message
        });
    }
};

// Get dashboard stats (all in one)
const getDashboardStats = async (req, res) => {
    try {
        const pool = await getPool();
        
        // Execute multiple queries in parallel
        const [usersCount, salesStats, topProducts, recentSales, salesByDay] = await Promise.all([
            pool.request().query('SELECT COUNT(*) as total FROM Users'),
            pool.request().query(`
                SELECT 
                    SUM(Quantity) as totalProductsSold,
                    SUM(Quantity * Price) as totalRevenue,
                    COUNT(DISTINCT ProductName) as uniqueProducts
                FROM Sales
            `),
            pool.request().query(`
                SELECT TOP 5
                    ProductName,
                    SUM(Quantity) as totalSold,
                    SUM(Quantity * Price) as revenue
                FROM Sales
                GROUP BY ProductName
                ORDER BY revenue DESC
            `),
            pool.request().query(`
                SELECT TOP 10
                    s.SaleID,
                    s.ProductName,
                    s.Quantity,
                    s.Price,
                    s.SaleDate,
                    u.FullName as SoldBy
                FROM Sales s
                LEFT JOIN Users u ON s.UserID = u.UserID
                ORDER BY s.SaleDate DESC
            `),
            pool.request().query(`
                SELECT TOP 7
                    FORMAT(SaleDate, 'ddd') as DayName,
                    SUM(Quantity * Price) as Revenue
                FROM Sales
                WHERE SaleDate >= DATEADD(day, -7, GETDATE())
                GROUP BY FORMAT(SaleDate, 'ddd'), DATEPART(weekday, SaleDate)
                ORDER BY DATEPART(weekday, SaleDate)
            `)
        ]);
        
        res.status(200).json({
            success: true,
            stats: {
                totalUsers: usersCount.recordset[0].total,
                totalProductsSold: salesStats.recordset[0].totalProductsSold || 0,
                totalRevenue: salesStats.recordset[0].totalRevenue || 0,
                uniqueProducts: salesStats.recordset[0].uniqueProducts || 0
            },
            topProducts: topProducts.recordset,
            recentSales: recentSales.recordset,
            weeklyTrend: salesByDay.recordset
        });
    } catch (error) {
        console.error('Error in getDashboardStats:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching dashboard stats',
            error: error.message
        });
    }
};

// Add new sale
const addSale = async (req, res) => {
    try {
        const { ProductName, Quantity, Price, SaleDate, UserID } = req.body;
        
        // Validation
        if (!ProductName || !Quantity || !Price || !SaleDate || !UserID) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }
        
        const pool = await getPool();
        const result = await pool.request()
            .input('ProductName', ProductName)
            .input('Quantity', Quantity)
            .input('Price', Price)
            .input('SaleDate', SaleDate)
            .input('UserID', UserID)
            .query(`
                INSERT INTO Sales (ProductName, Quantity, Price, SaleDate, UserID)
                OUTPUT INSERTED.*
                VALUES (@ProductName, @Quantity, @Price, @SaleDate, @UserID)
            `);
        
        res.status(201).json({
            success: true,
            message: 'Sale added successfully',
            data: result.recordset[0]
        });
    } catch (error) {
        console.error('Error in addSale:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding sale',
            error: error.message
        });
    }
};

// Add new user
const addUser = async (req, res) => {
    try {
        const { FullName, Email, Role } = req.body;
        
        if (!FullName || !Email) {
            return res.status(400).json({
                success: false,
                message: 'FullName and Email are required'
            });
        }
        
        const pool = await getPool();
        const result = await pool.request()
            .input('FullName', FullName)
            .input('Email', Email)
            .input('Role', Role || 'User')
            .query(`
                INSERT INTO Users (FullName, Email, Role)
                OUTPUT INSERTED.*
                VALUES (@FullName, @Email, @Role)
            `);
        
        res.status(201).json({
            success: true,
            message: 'User added successfully',
            data: result.recordset[0]
        });
    } catch (error) {
        console.error('Error in addUser:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding user',
            error: error.message
        });
    }
};


const getAllSales = async (req, res) => {
    try {
        const pool = await getPool();
        const result = await pool.request().query(`
            SELECT 
                ProductName,
                SUM(Quantity) as TotalQuantity,
                SUM(Quantity * Price) as TotalRevenue
            FROM Sales
            GROUP BY ProductName
            ORDER BY TotalRevenue DESC
        `);
        
        res.status(200).json({
            success: true,
            data: result.recordset
        });
    } catch (error) {
        console.error('Error in getAllSales:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sales data',
            error: error.message
        });
    }
};


module.exports = {
    getUsers,
    getUserById,
    getSalesSummary,
    getSalesTimeline,
    getDashboardStats,
    addSale,
    addUser,
    getAllSales
};