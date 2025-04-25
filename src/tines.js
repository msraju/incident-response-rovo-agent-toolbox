import { fetch } from "@forge/api";

export async function getHostAndUserDetails(payload, context) {
  console.log('Function getHostAndUserDetails called');
  console.log('Payload:', payload);
  console.debug('Context:', context);


  const { hostnameorID } = payload;
  console.log('Extracted hostnameorID:', hostnameorID);

  console.log('Sending request to Tines API...');

  // Construct the URL with the hostnameorID as a query parameter
  const url = new URL("https://tines.services.atlassian.com/webhook/053c59cd44e6bc617382dfae75d63f35/3a0e663fcbfb11988295707575288fc2");
  url.searchParams.set("user-inputs", hostnameorID); // Correct way to pass data in GET
  url.searchParams.set("issuekey", "CYBER-154143");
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
  const url = new URL("https://tines.services.atlassian.com/webhook/5b168c4c7c815adbdde63fffcc8cb67d/b12b2786ee9b80def48b942a50c9493e?mode=test");
  url.searchParams.set("hostID", hostID); // Correct way to pass data in GET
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
  const url = new URL("https://tines.services.atlassian.com/webhook/4df70ba8f97def88b519e69d6697d33c/4365ff561e45fe784788031d82c80ea5");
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
  const url = new URL("https://tines.services.atlassian.com/webhook/985ac6336f002182688d02d51a9fc0c1/efad21da40072bb4fb14f65c1fd0542a");
  url.searchParams.set("user-inputs", hostnameorID); // Correct way to pass data in GET
  url.searchParams.set("issuekey", "CYBER-154143");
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
  const url = new URL("https://tines.services.atlassian.com/webhook/377150a2ce178898f435a41bed2c87fd/bf6c84f0b40fc33ce161a64279bd1b18");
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
  const url = new URL("https://tines.services.atlassian.com/webhook/b82328e70732a1e2432aac8b46c30581/e3297a9558f0c84cc0ec40bc338cc81e");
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