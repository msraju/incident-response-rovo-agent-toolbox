import { fetch } from "@forge/api";

export async function getPwnedDetails(payload, context) {
    console.log('Function getPwnedDetails called');
    console.log('Payload:', payload);
    console.log('Context:', context);
  
    const { email } = payload;
    console.log('Extracted email:', email);
  
    console.log('Sending request to Tines API for HIBP details...');
    const url = new URL("https://tines.services.atlassian.com/webhook/1fb30fa507b4462b4640f6ba59dbfa74/12f1115e9464e64ca1c865b4e537d0a5?mode=test");
    url.searchParams.set("email", email);
  
    const tinesResponse = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    });
  
    console.log('Tines Response Status:', tinesResponse.status);
  
    if (!tinesResponse.ok) {
      console.error('Failed to retrieve HIBP details:', tinesResponse.status, tinesResponse.statusText);
      const errorBody = await tinesResponse.text();
      console.error("Error Body:", errorBody)
      return { error: `Failed to retrieve HIBP details. Status: ${tinesResponse.status}` };
    }
  
    console.log('Parsing Tines response...');
    const tinesData = await tinesResponse.json();
    console.log('Tines Data:', tinesData);
  
    console.log('Returning HIBP details data...');
    return tinesData;
  }