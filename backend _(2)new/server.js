import 'dotenv/config';
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import connectDB from './db.js';
import User from './user.js';
import Order from './models/Order.js';
import verifyToken from './middleware/auth.js';

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

const SECRET_KEY = process.env.SECRET_KEY || 'my-very-long-and-random-secret-key-12345';

app.post('/register', async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const userExists = await User.findOne({ $or: [{ username: email }, { email }] });
        if (userExists) {
            return res.status(400).json({ message: 'Email is already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username: email,
            email,
            password: hashedPassword,
            role: req.body.role || 'customer',
            firstName: req.body.firstName || '',
            lastName: req.body.lastName || '',
            country: req.body.country || '',
            state: req.body.state || '',
            district: req.body.district || '',
            phoneNumber: req.body.phoneNumber || ''
        });

        await newUser.save();
        res.status(201).json({ message: 'User Registered Successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.post('/login', async (req, res) => {
    try {
        const loginIdentifier = req.body.username || req.body.email;
        const user = await User.findOne({ $or: [{ username: loginIdentifier }, { email: loginIdentifier }] });

        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        const valid = await bcrypt.compare(req.body.password, user.password);

        if (!valid) {
            return res.status(401).json({ message: 'Incorrect password' });
        }

        const token = jwt.sign(
            {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                firstName: user.firstName,
                lastName: user.lastName
            },
            SECRET_KEY,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login successful',
            token,
            role: user.role,
            username: user.username
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/users/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/users/update-profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (req.body.email && req.body.email !== user.email) {
            const existingUser = await User.findOne({ email: req.body.email.toLowerCase() });
            if (existingUser && existingUser._id.toString() !== user._id.toString()) {
                return res.status(400).json({ message: 'Email is already registered' });
            }
            user.email = req.body.email.toLowerCase();
            user.username = req.body.email.toLowerCase();
        }

        if (req.body.name) {
            const parts = req.body.name.trim().split(/\s+/);
            user.firstName = parts.shift() || '';
            user.lastName = parts.join(' ') || '';
        }

        if (req.body.phone) {
            user.phoneNumber = req.body.phone;
        }

        await user.save();
        const safeUser = user.toObject();
        delete safeUser.password;
        res.json({ message: 'Profile updated successfully', user: safeUser });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get("/orders", verifyToken, async (req, res) => {

    try {

        let orders;

        if (req.user.role === "admin") {

            orders = await Order.find()
                .populate("assignedTo", "username");

        }

        else if (req.user.role === "agent") {

            orders = await Order.find({
                assignedTo: req.user.id
            }).populate("assignedTo", "username");

        }

        else {

            orders = await Order.find({
                customer: req.user.username
            });

        }

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.put('/orders/:id', verifyToken, async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
        res.json(updatedOrder);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.post('/orders', async (req, res) => {
    try {
        const { customer, phone, address, fuelType, pricePerLiter, quantity, shippingCharge, gstAmount, amount } = req.body;

        const newOrder = new Order({
            customer,
            phone,
            address,
            fuelType,
            pricePerLiter,
            quantity,
            shippingCharge,
            gstAmount,
            amount,
            paymentMode: 'Cash on Delivery (COD)',
            status: 'Pending'
        });

        await newOrder.save();
        res.status(201).json({ message: 'Order placed successfully!', order: newOrder });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get("/admin/customers", async (req, res) => {
    try {

        const customers = await User.find({
            role: "customer"
        });

        res.json(customers);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
});


app.get("/admin/agents", async (req, res) => {

    try {

        const agents = await User.find({
            role: "agent"
        });

        res.json(agents);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});



app.get("/admin/orders", async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("assignedTo", "username");


        res.json(orders);


    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});





app.put("/admin/assign/:id", async (req, res) => {

    try {

        const { agentId } = req.body;


        const order = await Order.findById(req.params.id);


        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }


        order.assignedTo = agentId;

        order.status = "Assigned";


        await order.save();



        res.json({
            message: "Agent assigned successfully",
            order
        });



    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});






app.put("/admin/status/:id", async (req, res) => {

    try {


        const order = await Order.findById(req.params.id);


        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }


        order.status = req.body.status;


        await order.save();


        res.json(order);



    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});
app.listen(3000, () => console.log('Server running on port 3000'));

