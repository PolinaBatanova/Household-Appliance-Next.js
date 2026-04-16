import db from "@/lib/db";
import { NextResponse } from "next/server";
 
export async function PUT(req, { params }) {
  try {

    // Await params to safely extract the dynamic ID from the URL
    const { id } = await params;
    const body = await req.json();
 
    // Check that the cost is a valid positive number
    if (!body.cost || isNaN(body.cost) || parseFloat(body.cost) <= 0) {
      return NextResponse.json({ error: "Cost must be a positive number" }, { status: 400 });
    }
 
    if (body.type && body.brand) {

      // Execute a complete update of all details
      await db.execute(
        `UPDATE Appliances SET 
         ApplianceType=?, Brand=?, ModelNumber=?, PurchaseDate=?, WarrantyExpirationDate=?, Cost=? 
         WHERE ApplianceID=?`,
        [body.type, body.brand, body.modelNumber, body.purchaseDate, body.warrantyDate, body.cost, id]
      );
    } else {

      // Execute only updated cost 
      await db.execute(
        "UPDATE Appliances SET Cost = ? WHERE ApplianceID = ?",
        [body.cost, id]
      );
    }
 
    return NextResponse.json({ message: "Update successful" });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
 
export async function DELETE(req, { params }) {
  try {

    // Await params to extract ID for deletion
    const { id } = await params;

    // Remove the specific record from the db
    await db.execute("DELETE FROM Appliances WHERE ApplianceID = ?", [id]);
    
    return NextResponse.json({ message: "Appliance Deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
