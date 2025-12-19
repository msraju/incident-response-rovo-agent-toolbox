import { fetch } from "@forge/api";

export async function getPwnedDetails(payload, context) {
  console.log('Function getPwnedDetails called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { email } = payload;
  console.log('Extracted email:', email);

  console.log('Sending request to Tines API for HIBP details...');
  const url = new URL(process.env.TINES_WEBHOOK_HIBP);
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