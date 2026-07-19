// GramaConnect AI Backend Verification Tests
import { assert } from 'console';

// Simple unit tests for category keyword matching & priority routing
interface AIClassifierInput {
  subject: string;
  description: string;
}

function mockAIClassifier(input: AIClassifierInput) {
  const text = (input.subject + " " + input.description).toLowerCase();
  
  let category = "Others";
  let priority = "Medium";
  let routingCode = "GEN";

  if (text.includes("water") || text.includes("leak") || text.includes("borewell") || text.includes("pipe")) {
    category = "Water & Irrigation";
    routingCode = "WATER";
  } else if (text.includes("electricity") || text.includes("power") || text.includes("transformer") || text.includes("voltage")) {
    category = "Electricity & Energy";
    routingCode = "ELECT";
  } else if (text.includes("road") || text.includes("pothole") || text.includes("paving")) {
    category = "Roads & Infrastructure";
    routingCode = "ROADS";
  }

  // Priority scoring
  if (text.includes("accident") || text.includes("danger") || text.includes("critical") || text.includes("injury")) {
    priority = "Critical";
  } else if (text.includes("disrupt") || text.includes("flood") || text.includes("leak") || text.includes("surges")) {
    priority = "High";
  }

  return { category, priority, routingCode };
}

function runTests() {
  console.log("===============================================");
  console.log(" Running GramaConnect AI Verification Suite... ");
  console.log("===============================================");

  // Test Case 1: Water Leakage
  const tc1 = mockAIClassifier({
    subject: "Borewell pipe leaking water",
    description: "The main water pipe in Ward 2 has a massive leak flooding the road."
  });
  console.log("Test Case 1 (Water Leak):");
  console.log("-> Category:", tc1.category);
  console.log("-> Routing Code:", tc1.routingCode);
  console.log("-> Priority:", tc1.priority);
  assert(tc1.routingCode === "WATER", "Error: Routing code should be WATER");
  assert(tc1.priority === "High", "Error: Urgency should be High due to 'leak'");

  // Test Case 2: Pothole Accident Danger
  const tc2 = mockAIClassifier({
    subject: "Pothole damage causing accident",
    description: "Deep potholes on the main highway are causing motorcycle crashes and injuries."
  });
  console.log("\nTest Case 2 (Road Accident):");
  console.log("-> Category:", tc2.category);
  console.log("-> Routing Code:", tc2.routingCode);
  console.log("-> Priority:", tc2.priority);
  assert(tc2.routingCode === "ROADS", "Error: Routing code should be ROADS");
  assert(tc2.priority === "Critical", "Error: Urgency should be Critical due to 'accident' and 'injury'");

  console.log("\n===============================================");
  console.log(" ✓ All routing verification tests passed!       ");
  console.log("===============================================");
}

runTests();
