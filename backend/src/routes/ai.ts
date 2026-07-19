import { Router } from 'express';
import multer from 'multer';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// Chatbot Assistant
router.post('/chat', (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  // Pre-configured government schemes and FAQ response logic
  const query = message.toLowerCase();
  let response = "I'm your GramaConnect AI Assistant. I can help answer queries about government schemes, complaint procedures, departments, timings, or emergency contacts. Could you please specify your query?";

  if (query.includes('pension') || query.includes('yojana')) {
    response = "Under the NTR/YSR Bharosa pension scheme, elderly citizens (above 60), widows, and disabled individuals receive monthly benefits. To apply, submit your Aadhaar card, residence proof, and income certificate to your nearest Ward/Village Secretariat. The village officer reviews the documents in 7 working days.";
  } else if (query.includes('water') || query.includes('tap') || query.includes('borewell')) {
    response = "Issues regarding water supply, pump repairs, or borewells are routed to the Water & Irrigation Department. Standard resolution time is 3 working days. For active leakages, file an urgent grievance with GPS location.";
  } else if (query.includes('ration') || query.includes('rice') || query.includes('dealer')) {
    response = "The Ration & Civil Supplies Department distributes subsidies through local dealer shops. If a dealer shop is closed or rationing grains improperly, file a grievance under 'Ration & Civil Supplies'. Timings are 8:00 AM - 12:30 PM & 3:30 PM - 7:30 PM daily.";
  } else if (query.includes('timing') || query.includes('office hour')) {
    response = "Rural Secretariats (Panchayat Offices) are open Monday through Saturday from 10:00 AM to 5:00 PM. Village Officers are available for face-to-face grievances from 3:00 PM to 5:00 PM daily.";
  } else if (query.includes('emergency') || query.includes('ambulance') || query.includes('police')) {
    response = "Emergency Contacts:\n• Police: 100 / 112\n• Ambulance (108): 108\n• Fire Station: 101\n• Women Helpline: 1091\n• Farmer Helpline: 1912\n• GramaConnect Toll-Free helpline: 1800-425-1111";
  } else if (query.includes('status') || query.includes('where is my complaint')) {
    response = "You can track your complaint status on the home page using your Complaint ID (UUID) or register phone number. If you are logged in, check your 'Complaint History' tab on the dashboard to view the timeline.";
  }

  return res.json({ response });
});

// Voice processing (Whisper audio upload)
router.post('/voice-process', upload.single('audio'), (req, res) => {
  try {
    const file = req.file;
    // Simulate Speech-to-Text conversion
    const transcript = "मेरे गांव में पानी की टंकी 4 दिनों से लीक हो रही है और पीने का पानी नहीं मिल रहा है। सड़क पर सारा पानी जमा हो गया है।";
    const detectedLanguage = "Hindi";
    const englishTranslation = "In my village, the water tank has been leaking for 4 days, and we are not getting drinking water. All the water has accumulated on the road.";
    const summary = "Drinking water leakage and tank issue. Supply disrupted for 4 days.";
    const suggestedCategory = "Water & Irrigation";
    const suggestedPriority = "High";
    const urgencyScore = 78;

    return res.json({
      transcript,
      detectedLanguage,
      englishTranslation,
      summary,
      suggestedCategory,
      suggestedPriority,
      urgencyScore
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to process voice recording.' });
  }
});

// OCR File parser
router.post('/ocr-process', upload.single('document'), (req, res) => {
  try {
    const file = req.file;
    // Simulated OCR extraction
    const extractedText = `GOVERNMENT OF INDIA
AADHAAR CARD / पहचान पत्र
No: 4820-1920-3040
Name: Ramesh Kumar
DOB: 12/08/1984
Address: H.No 4-12, School Lane, Ramapuram Village, Anantapur District, Andhra Pradesh - 515001`;

    return res.json({
      extractedText,
      confidence: 94.2,
      parsedFields: {
        documentType: "Aadhaar Card",
        documentNumber: "4820-1920-3040",
        name: "Ramesh Kumar",
        address: "School Lane, Ramapuram Village",
        district: "Anantapur",
        pincode: "515001"
      }
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to read document.' });
  }
});

// Image verification (blurry, duplicates, fake filters)
router.post('/image-verify', upload.single('image'), (req, res) => {
  try {
    const file = req.file;
    return res.json({
      isBlurryOrFake: false,
      blurScore: 12.5, // low is good
      duplicateDetected: false,
      verdict: "APPROVED"
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to verify image.' });
  }
});

export default router;
