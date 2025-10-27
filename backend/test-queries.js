import mongoose from "mongoose";

// Test data for queries
const sampleQueries = [
  {
    Url_call: "https://dxc03zgurdly9.cloudfront.net/sample1/recording.wav",
    Call_data: "User named 'John Smith' with number '+1-555-0123' called regarding a billing issue. Customer was confused about their monthly charges and needed clarification on their account statement.",
    Transcript: "Agent: Hello, thank you for calling our support line. How can I help you today?\nCustomer: Hi, I'm John Smith and I'm calling about my bill. I don't understand why it's so high this month.\nAgent: I'd be happy to help you review your billing statement. Can you provide your account number?\nCustomer: Sure, it's 123456789.\nAgent: Thank you. I can see your account now. Your bill shows charges for premium services that were added last month.\nCustomer: I didn't authorize those charges!\nAgent: I understand your concern. Let me help you resolve this issue...",
    Call_Summary: "Customer John Smith called about unexpected charges on their bill. Issue resolved by removing unauthorized premium services and providing credit.",
    Solved: false
  },
  {
    Url_call: "https://dxc03zgurdly9.cloudfront.net/sample2/recording.wav",
    Call_data: "User named 'Sarah Johnson' with number '+1-555-0456' requested technical support for their mobile app. Customer was unable to log in and needed password reset assistance.",
    Transcript: "Agent: Good morning, this is technical support. How may I assist you?\nCustomer: Hi, I'm Sarah Johnson and I can't log into the mobile app. It keeps saying my password is incorrect.\nAgent: I can help you with that. Let me guide you through the password reset process.\nCustomer: That would be great, thank you.\nAgent: First, let's verify your account. Can you provide your email address?\nCustomer: Sure, it's sarah.johnson@email.com\nAgent: Perfect. I've sent a password reset link to your email...",
    Call_Summary: "Sarah Johnson needed password reset assistance for mobile app login. Successfully guided through reset process.",
    Solved: false
  },
  {
    Url_call: "https://dxc03zgurdly9.cloudfront.net/sample3/recording.wav",
    Call_data: "User named 'Unknown' with number 'Unknown' mistakenly commented and clarified that they did not need assistance. No further action was required.",
    Transcript: "Agent: Hello, thank you for calling our support line. How can I help you today?\nCustomer: Oh, I'm sorry. I think I dialed the wrong number. I was trying to call a different company.\nAgent: No problem at all. Is there anything I can help you with while you're here?\nCustomer: No, thank you. I'll just hang up and call the correct number.\nAgent: Alright, have a great day!\nCustomer: You too, bye!",
    Call_Summary: "Customer called by mistake and clarified they dialed the wrong number. No assistance needed.",
    Solved: false
  }
];

// Local MongoDB connection string for Query management (same as company/employee data)
const MONGO_URI = "mongodb://localhost:27017/company_employee_management";

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to Local MongoDB for Query Management");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
}

// Import the Query model
const Query = mongoose.model("Query", new mongoose.Schema({
  Solved: { type: Boolean, default: false, required: true },
  Url_call: { type: String, required: true },
  Call_data: { type: String, required: true },
  Transcript: { type: String, required: true },
  Call_Summary: { type: String, required: true },
  closedBy: {
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
    employeeName: String,
    closedAt: { type: Date, default: Date.now }
  }
}, { timestamps: true }));

// Insert sample queries
async function insertSampleQueries() {
  try {
    // Clear existing queries
    await Query.deleteMany({});
    console.log("🗑️ Cleared existing queries");

    // Insert new sample queries
    const insertedQueries = await Query.insertMany(sampleQueries);
    console.log(`✅ Inserted ${insertedQueries.length} sample queries`);

    // Display the inserted queries
    console.log("\n📋 Sample Queries Created:");
    insertedQueries.forEach((query, index) => {
      console.log(`\n${index + 1}. ${query.Call_Summary}`);
      console.log(`   Status: ${query.Solved ? 'Closed' : 'Open'}`);
      console.log(`   ID: ${query._id}`);
    });

  } catch (error) {
    console.error("❌ Error inserting sample queries:", error.message);
  }
}

// Main function
async function main() {
  console.log("🚀 Starting query test data insertion to Local MongoDB...\n");
  
  await connectDB();
  await insertSampleQueries();
  
  console.log("\n✅ Test data insertion completed!");
  console.log("💡 You can now test the query management system in your application.");
  
  // Close the connection
  await mongoose.connection.close();
  console.log("🔌 Database connection closed");
}

// Run the script
main().catch(console.error);
