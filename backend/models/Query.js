import mongoose from "mongoose";

// Schema uses the default mongoose connection (local DB configured in server.js)
const summarySchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true, index: true },
    Solved: { type: Boolean, default: false, required: true },
    Url_call: { type: String, required: true },
    Call_data: { type: String, required: true },
    Transcript: { type: String, required: true },
    Complaint_Summary: { type: String, required: false }, 
    Call_Summary: { type: String, required: true },
    closedBy: {
      employeeId: { type: String },
      employeeName: { type: String },
      closedAt: { type: Date }
    }
  },
  { timestamps: true }
);

// Export model on the default connection, forcing collection name to "Summary"
export default mongoose.models.Summary || mongoose.model("Summary", summarySchema, "Summary");


// [
//   {
//       "event": "call_analyzed",
//       "call": {
//           "call_id": "call_0b7c1f5c412c6401ac7d75dfe16",
//           "call_type": "web_call",
//           "agent_id": "agent_b5bab6e9028ec87e4423faec4b",
//           "agent_version": 0,
//           "agent_name": "Single-Prompt Agent",
//           "call_status": "ended",
//           "start_timestamp": 1756578627904,
//           "end_timestamp": 1756578657734,
//           "duration_ms": 29830,
//           "transcript": "User: Hello, hi\nUser: hello hello\nAgent: Hello! How can I help you today?\n\nUser: Am I talking to नपोना restaurant?\nAgent: You've reached Shree Annapurna Pure Veg Restaurant. How may I assist you?\n",
//           "transcript_object": [
//               {
//                   "role": "user",
//                   "content": "Hello, hi",
//                   "words": [
//                       {
//                           "word": "Hello, ",
//                           "start": 10.737,
//                           "end": 11.237
//                       },
//                       {
//                           "word": "hi",
//                           "start": 12.237,
//                           "end": 12.737
//                       }
//                   ]
//               },
//               {
//                   "role": "user",
//                   "content": "hello hello",
//                   "words": [
//                       {
//                           "word": "hello ",
//                           "start": 13.777,
//                           "end": 14.277
//                       },
//                       {
//                           "word": "hello",
//                           "start": 14.337,
//                           "end": 14.837
//                       }
//                   ]
//               },
//               {
//                   "role": "agent",
//                   "content": "Hello! How can I help you today?\n",
//                   "words": [
//                       {
//                           "word": "Hello! ",
//                           "start": 16.187,
//                           "end": 16.872
//                       },
//                       {
//                           "word": "How ",
//                           "start": 16.894916748046874,
//                           "end": 17.068916748046874
//                       },
//                       {
//                           "word": "can ",
//                           "start": 17.068916748046874,
//                           "end": 17.219916748046874
//                       },
//                       {
//                           "word": "I ",
//                           "start": 17.219916748046874,
//                           "end": 17.312916748046874
//                       },
//                       {
//                           "word": "help ",
//                           "start": 17.312916748046874,
//                           "end": 17.510916748046874
//                       },
//                       {
//                           "word": "you ",
//                           "start": 17.510916748046874,
//                           "end": 17.637916748046877
//                       },
//                       {
//                           "word": "today?",
//                           "start": 17.637916748046877,
//                           "end": 18.311916748046876
//                       },
//                       {
//                           "word": "\n",
//                           "start": 18.357541748046874,
//                           "end": 18.636541748046874
//                       }
//                   ],
//                   "metadata": {
//                       "response_id": 2
//                   }
//               },
//               {
//                   "role": "user",
//                   "content": "Am I talking to नपोना restaurant?",
//                   "words": [
//                       {
//                           "word": "Am ",
//                           "start": 19.507,
//                           "end": 19.826999999999998
//                       },
//                       {
//                           "word": "I ",
//                           "start": 19.826999999999998,
//                           "end": 19.987
//                       },
//                       {
//                           "word": "talking ",
//                           "start": 19.987,
//                           "end": 20.387
//                       },
//                       {
//                           "word": "to ",
//                           "start": 20.387,
//                           "end": 20.887
//                       },
//                       {
//                           "word": "नपोना ",
//                           "start": 21.357,
//                           "end": 21.857
//                       },
//                       {
//                           "word": "restaurant?",
//                           "start": 22.122,
//                           "end": 22.622
//                       }
//                   ]
//               },
//               {
//                   "role": "agent",
//                   "content": "You've reached Shree Annapurna Pure Veg Restaurant. How may I assist you?",
//                   "words": [
//                       {
//                           "word": "You've ",
//                           "start": 23.817,
//                           "end": 24.072
//                       },
//                       {
//                           "word": "reached ",
//                           "start": 24.072,
//                           "end": 24.444
//                       },
//                       {
//                           "word": "Shree ",
//                           "start": 24.444,
//                           "end": 24.781
//                       },
//                       {
//                           "word": "Annapurna ",
//                           "start": 24.781,
//                           "end": 25.35
//                       },
//                       {
//                           "word": "Pure ",
//                           "start": 25.35,
//                           "end": 25.617
//                       },
//                       {
//                           "word": "Veg ",
//                           "start": 25.617,
//                           "end": 25.872
//                       },
//                       {
//                           "word": "Restaurant. ",
//                           "start": 25.872,
//                           "end": 26.778
//                       },
//                       {
//                           "word": "How ",
//                           "start": 26.789583251953125,
//                           "end": 27.067583251953124
//                       },
//                       {
//                           "word": "may ",
//                           "start": 27.067583251953124,
//                           "end": 27.241583251953124
//                       },
//                       {
//                           "word": "I ",
//                           "start": 27.241583251953124,
//                           "end": 27.392583251953123
//                       },
//                       {
//                           "word": "assist ",
//                           "start": 27.392583251953123,
//                           "end": 27.903583251953126
//                       },
//                       {
//                           "word": "you?",
//                           "start": 27.903583251953126,
//                           "end": 28.495583251953125
//                       }
//                   ],
//                   "metadata": {
//                       "response_id": 3
//                   }
//               }
//           ],
//           "transcript_with_tool_calls": [
//               {
//                   "role": "user",
//                   "content": "Hello, hi",
//                   "words": [
//                       {
//                           "word": "Hello, ",
//                           "start": 10.737,
//                           "end": 11.237
//                       },
//                       {
//                           "word": "hi",
//                           "start": 12.237,
//                           "end": 12.737
//                       }
//                   ]
//               },
//               {
//                   "role": "user",
//                   "content": "hello hello",
//                   "words": [
//                       {
//                           "word": "hello ",
//                           "start": 13.777,
//                           "end": 14.277
//                       },
//                       {
//                           "word": "hello",
//                           "start": 14.337,
//                           "end": 14.837
//                       }
//                   ]
//               },
//               {
//                   "role": "agent",
//                   "content": "Hello! How can I help you today?\n",
//                   "words": [
//                       {
//                           "word": "Hello! ",
//                           "start": 16.187,
//                           "end": 16.872
//                       },
//                       {
//                           "word": "How ",
//                           "start": 16.894916748046874,
//                           "end": 17.068916748046874
//                       },
//                       {
//                           "word": "can ",
//                           "start": 17.068916748046874,
//                           "end": 17.219916748046874
//                       },
//                       {
//                           "word": "I ",
//                           "start": 17.219916748046874,
//                           "end": 17.312916748046874
//                       },
//                       {
//                           "word": "help ",
//                           "start": 17.312916748046874,
//                           "end": 17.510916748046874
//                       },
//                       {
//                           "word": "you ",
//                           "start": 17.510916748046874,
//                           "end": 17.637916748046877
//                       },
//                       {
//                           "word": "today?",
//                           "start": 17.637916748046877,
//                           "end": 18.311916748046876
//                       },
//                       {
//                           "word": "\n",
//                           "start": 18.357541748046874,
//                           "end": 18.636541748046874
//                       }
//                   ],
//                   "metadata": {
//                       "response_id": 2
//                   }
//               },
//               {
//                   "role": "user",
//                   "content": "Am I talking to नपोना restaurant?",
//                   "words": [
//                       {
//                           "word": "Am ",
//                           "start": 19.507,
//                           "end": 19.826999999999998
//                       },
//                       {
//                           "word": "I ",
//                           "start": 19.826999999999998,
//                           "end": 19.987
//                       },
//                       {
//                           "word": "talking ",
//                           "start": 19.987,
//                           "end": 20.387
//                       },
//                       {
//                           "word": "to ",
//                           "start": 20.387,
//                           "end": 20.887
//                       },
//                       {
//                           "word": "नपोना ",
//                           "start": 21.357,
//                           "end": 21.857
//                       },
//                       {
//                           "word": "restaurant?",
//                           "start": 22.122,
//                           "end": 22.622
//                       }
//                   ]
//               },
//               {
//                   "role": "agent",
//                   "content": "You've reached Shree Annapurna Pure Veg Restaurant. How may I assist you?",
                
//                   "metadata": {
//                       "response_id": 3
//                   }
//               }
//           ],
//           "recording_url": "https://example.com/recording.wav",
//           "public_log_url": "https://example.com/public.log",
//           "disconnection_reason": "user_hangup",
          
//           "call_cost": {
//               "total_duration_unit_price": 0.1216667,
//               "product_costs": [
//                   {
//                       "product": "elevenlabs_tts",
//                       "unit_price": 0.1166667,
//                       "cost": 3.5
//                   },
//                   {
//                       "product": "gemini_2_0_flash_lite",
//                       "unit_price": 0.005,
//                       "cost": 0.15
//                   }
//               ],
//               "combined_cost": 3.65,
//               "total_duration_seconds": 30
//           },
//           "call_analysis": {
//               "call_summary": "The user initiated the call by confirming if they were speaking to a specific restaurant, and the agent clarified that they had reached Shree Annapurna Pure Veg Restaurant. The call is in the early stages with no specific request made yet.",
//               "in_voicemail": false,
//               "user_sentiment": "Neutral",
//               "call_successful": false,
//               "custom_analysis_data": {
//                   "_complaint_summary": "User is inquiring if they are talking to नपोना restaurant. User details: Not provided."
//               }
//           },
//           "opt_out_sensitive_data_storage": false,
//           "data_storage_setting": "everything",
//           "opt_in_signed_url": false,
//           "llm_token_usage": {
//               "values": [
//                   1068,
//                   1073,
//                   1097
//               ],
//               "average": 1079.3333333333333,
//               "num_requests": 3
//           },
//           "access_token": "eyJhbGciOiJIUzI1NiJ9.eyJ2aWRlbyI6eyJyb29tSm9pbiI6dHJ1ZSwicm9vbSI6IndlYl9jYWxsXzBiN2MxZjVjNDEyYzY0MDFhYzdkNzVkZmUxNiJ9LCJpc3MiOiJBUElqWGZBMzVHTmM3WHgiLCJleHAiOjE3NTY1NzkyMjYsIm5iZiI6MCwic3ViIjoiY2xpZW50In0.QsOEhUgIk6bdxY19JdOPcsNTSmp1rmiyCO0ZyKnaqrg"
//       }
//   }
// ]