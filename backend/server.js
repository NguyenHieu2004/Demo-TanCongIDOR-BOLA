const express = require("express");
const cors = require("cors");

const authRoutes =
    require("./routes/authRoutes");

const profileRoutes =
    require("./routes/profileRoutes");

const orderRoutes =
    require("./routes/orderRoutes");

const fileRoutes =
    require("./routes/fileRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api",
    authRoutes);

app.use("/api",
    profileRoutes);

app.use("/api", 
    orderRoutes);

app.use("/api", 
    fileRoutes);

app.listen(
    5500,
    () => {
        console.log(
            "Server running on port 5500"
        );
    }
);