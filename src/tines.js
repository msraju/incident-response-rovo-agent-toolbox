import { fetch } from "@forge/api";

export async function getHostAndUserDetails(payload, context) {
  console.log('Function getHostAndUserDetails called');
  console.log('Payload:', payload);
  console.debug('Context:', context);


  const { hostnameorID } = payload;
  console.log('Extracted hostnameorID:', hostnameorID);

  console.log('Sending request to Tines API...');

  // Construct the URL with the hostnameorID as a query parameter
  const url = new URL(process.env.TINES_WEBHOOK_HOST_DETAILS);
  url.searchParams.set("user-inputs", hostnameorID); 
  // url.searchParams.set("issuekey", "CYBER-1234"); // Example Issue Key
  url.searchParams.set("aaid", context.principal.accountId); // Add the accountId to the query parameters

  const tinesResponse = await fetch(url.toString(), { // Use the constructed URL
    method: "GET",
    headers: {
      "Content-Type": "application/json" // Still include this if the API expects JSON back
    },
  }); // No body for GET

  console.log('Tines Response Status:', tinesResponse.status);

  if (!tinesResponse.ok) {
    console.error('Failed to retrieve host and user details:', tinesResponse.status, tinesResponse.statusText); // Include status code for better debugging
    const errorBody = await tinesResponse.text(); // Try to get the error body from the response
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve host and user details. Status: ${tinesResponse.status}` }; // Include status in error message
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning Tines data...');
  return tinesData;
}

export async function getHostForensics(payload, context) {
  console.log('Function getHostForensics called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { hostID, ticketNumber } = payload;
  console.log('Extracted hostID:', hostID);
  console.log('Extracted ticketNumber:', ticketNumber);

  console.log('Sending request to Tines API for host forensics...');

  // Construct the URL with the hostID and ticketNumber as query parameters
  const url = new URL(process.env.TINES_WEBHOOK_FORENSICS);
  url.searchParams.set("hostID", hostID); 
  url.searchParams.set("ticketNumber", ticketNumber);
  url.searchParams.set("aaid", context.principal.accountId); 

  const tinesResponse = await fetch(url.toString(), { // Use the constructed URL
    method: "GET",
    headers: {
      "Content-Type": "application/json" // Still include this if the API expects JSON back
    },
  }); // No body for GET

  console.log('Tines Response Status:', tinesResponse.status);

  if (!tinesResponse.ok) {
    console.error('Failed to retrieve host forensics:', tinesResponse.status, tinesResponse.statusText); // Include status code for better debugging
    const errorBody = await tinesResponse.text(); // Try to get the error body from the response
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve host forensics. Status: ${tinesResponse.status}` }; // Include status in error message
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning host forensics data...');
  return tinesData;
}

export async function getWhoisDetails(payload, context) {
  console.log('Function getWhoisDetails called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { domain } = payload;
  console.log('Extracted domain:', domain);

  console.log('Sending request to Tines API for WHOIS details...');
  console.log('Sending request to Tines API for WHOIS details...');
  const url = new URL(process.env.TINES_WEBHOOK_WHOIS);
  url.searchParams.set("domain", domain);
  url.searchParams.set("aaid", context.principal.accountId); 

  const tinesResponse = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  console.log('Tines Response Status:', tinesResponse.status);
  if (!tinesResponse.ok) {
    console.error('Failed to retrieve WHOIS details:', tinesResponse.status, tinesResponse.statusText);
    const errorBody = await tinesResponse.text();
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve WHOIS details. Status: ${tinesResponse.status}` };
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning WHOIS details data...');
  return tinesData;

}

export async function getHostStatus(payload, context) {
  console.log('Function getHostStatus called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { hostnameorID } = payload;
  console.log('Extracted hostnameorID:', hostnameorID);

  console.log('Sending request to Tines API...');

  // Construct the URL with the hostnameorID as a query parameter
  const url = new URL(process.env.TINES_WEBHOOK_HOST_STATUS);
  url.searchParams.set("user-inputs", hostnameorID); 
  // url.searchParams.set("issuekey", "CYBER-1234"); // Example Issue Key
  url.searchParams.set("aaid", context.principal.accountId); 

  const tinesResponse = await fetch(url.toString(), { // Use the constructed URL
    method: "GET",
    headers: {
      "Content-Type": "application/json" // Still include this if the API expects JSON back
    },
  }); // No body for GET

  console.log('Tines Response Status:', tinesResponse.status);

  if (!tinesResponse.ok) {
    console.error('Failed to retrieve host status:', tinesResponse.status, tinesResponse.statusText); // Include status code for better debugging
    const errorBody = await tinesResponse.text(); // Try to get the error body from the response
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve host status. Status: ${tinesResponse.status}` }; // Include status in error message
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning host status data...');
  return tinesData;
}

export async function getVTDetails(payload, context) {
  console.log('Function getVTDetails called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { domain } = payload;
  console.log('Extracted domain:', domain);

  console.log('Sending request to Tines API for VirusTotal details...');
  console.log('Sending request to Tines API for VirusTotal details...');
  const url = new URL(process.env.TINES_WEBHOOK_VT);
  url.searchParams.set("domain", domain);
  url.searchParams.set("aaid", context.principal.accountId);  // Correct way to pass data in GET

  const tinesResponse = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  console.log('Tines Response Status:', tinesResponse.status);
  if (!tinesResponse.ok) {
    console.error('Failed to retrieve VirusTotal details:', tinesResponse.status, tinesResponse.statusText);
    const errorBody = await tinesResponse.text();
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve VirusTotal details. Status: ${tinesResponse.status}` };
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning VirusTotal details data...');
  return tinesData;
}

export async function getPhoneNumberDetails(payload, context) {
  console.log('Function getPhoneNumberDetails called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { phoneNumber } = payload;
  console.log('Extracted phoneNumber:', phoneNumber);

  console.log('Sending request to Tines API for Phone details...');
  console.log('Sending request to Tines API for Phone details...');
  const url = new URL(process.env.TINES_WEBHOOK_PHONE);
  url.searchParams.set("phoneNumber", phoneNumber);
  url.searchParams.set("aaid", context.principal.accountId);  // Correct way to pass data in GET
  
  const tinesResponse = await fetch(url.toString(), {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
  });
  console.log('Tines Response Status:', tinesResponse.status);
  if (!tinesResponse.ok) {
    console.error('Failed to retrieve Phone details:', tinesResponse.status, tinesResponse.statusText);
    const errorBody = await tinesResponse.text();
    console.error("Error Body:", errorBody)
    return { error: `Failed to retrieve Phone details. Status: ${tinesResponse.status}` };
  }

  console.log('Parsing Tines response...');
  const tinesData = await tinesResponse.json();
  console.log('Tines Data:', tinesData);

  console.log('Returning Phone details data...');
  return tinesData;
}