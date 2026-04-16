import db from "@/lib/db";
import { NextResponse } from "next/server";

// Handles saving a new appliance (POST request)
export async function POST(req) {
  try {
    const body = await req.json();
    const errors = {};

    let { 
      firstName, lastName, address, mobile, email, eircode,
      type, brand, modelNumber, serial, purchaseDate, warrantyDate, cost 
    } = body;

    // Validation patterns
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const eircodeRegex = /^[A-Z]\d{2}\s?[A-Z0-9]{4}$/; 
    const modelRegex = /^\d{3}-\d{3}-\d{4}$/;    
    const serialRegex = /^\d{4}-\d{4}-\d{4}$/;   

    // Validation checks
    if (!firstName || !firstName.trim()) errors.firstName = "First name is required";
    if (!lastName || !lastName.trim()) errors.lastName = "Last name is required";
    if (!address || !address.trim()) errors.address = "Address is required";
    if (!mobile || !mobile.trim()) errors.mobile = "Mobile number is required";
    if (!brand || !brand.trim()) errors.brand = "Brand is required";
    if (!type) errors.type = "Appliance type is required";
    if (!emailRegex.test(email)) errors.email = "Invalid email format";
    if (!eircodeRegex.test(eircode)) errors.eircode = "Eircode format: e.g. D01 A234 or T12 AB34";
    if (!modelRegex.test(modelNumber)) errors.model = "Model format: 000-000-0000";
    if (!serialRegex.test(serial)) errors.serial = "Serial format: 0000-0000-0000";
    if (!cost || isNaN(cost) || parseFloat(cost) <= 0) {
        errors.cost = "Cost must be a positive number";
    }
    
    // If errors exist, return user msg
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // Check if user exists, if not create new user
    let [userRows] = await db.execute("SELECT UserID FROM Users WHERE Email = ?", [email]);
    let userId;

    if (userRows.length === 0) {
      const [userResult] = await db.execute(
        "INSERT INTO Users (FirstName, LastName, Address, Mobile, Email, Eircode) VALUES (?, ?, ?, ?, ?, ?)",
        [firstName, lastName, address, mobile, email, eircode]
      );
      userId = userResult.insertId;
    } else {
      userId = userRows[0].UserID;
    }

    // Check for duplicate serial number
    const [existing] = await db.execute("SELECT ApplianceID FROM Appliances WHERE SerialNumber = ?", [serial]);
    if (existing.length > 0) {
      return NextResponse.json({ message: "This Serial Number is already registered!" }, { status: 400 });
    }

    // Insert new appliance linked to user
    await db.execute(
      "INSERT INTO Appliances (UserID, ApplianceType, Brand, ModelNumber, SerialNumber, PurchaseDate, WarrantyExpirationDate, Cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [userId, type, brand, modelNumber, serial, purchaseDate, warrantyDate, cost]
    );

    return NextResponse.json({ message: "New appliance added successfully." });

  } catch (error) {
    console.error("DATABASE ERROR:", error);
    return NextResponse.json({ message: "Database error", details: error.message }, { status: 500 });
  }
}

// Handles searching for an appliance (GET request)
export async function GET(req) {
  try {

    // Extract serial number from query parameters
    const { searchParams } = new URL(req.url);
    const serial = searchParams.get("serial");
    if (!serial) return NextResponse.json({ error: "Serial required" }, { status: 400 });

    // Join Appliances and Users tables
    const [rows] = await db.execute(
      "SELECT a.*, u.FirstName, u.LastName FROM Appliances a JOIN Users u ON a.UserID = u.UserID WHERE a.SerialNumber = ?", 
      [serial]
    );

    if (rows.length === 0) return NextResponse.json({ message: "No matching appliance found!" }, { status: 404 });

    // Return the first matching appliance with user details
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}