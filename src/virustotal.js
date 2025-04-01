import { fetch } from "@forge/api";

export async function getDomainDetails(payload, context) {
  console.log('Function getDomainDetails called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { domain } = payload;
  const apiKey = process.env.VIRUS_TOTAL_KEY;
  console.log('API Key:', apiKey);
  console.log('Domain to check:', domain);

  console.log('Submitting domain to VirusTotal for analysis...');
  const submitResponse = await fetch(`https://www.virustotal.com/api/v3/domains/${encodeURIComponent(domain)}`, {
    method: "GET",
    headers: {
      "x-apikey": apiKey,
      "Content-Type": "application/json"
    }
  });

  console.log('Submit Response Status:', submitResponse.status);

  if (!submitResponse.ok) {
    console.error('Failed to submit domain for analysis:', submitResponse.statusText);
    const errorBody = await submitResponse.text();
    console.error('Error Body:', errorBody);
    return { error: "Failed to submit domain for analysis." };
  }

  const analysisData = await submitResponse.json();
  console.log('Analysis Data:', analysisData);

  return analysisData; // Return the full analysis data for better debugging
}

export async function getHashVerdict(payload, context) {
  console.log('Function getHashVerdict called');
  console.log('Payload:', payload);
  console.log('Context:', context);

  const { hash } = payload;
  const apiKey = process.env.VIRUS_TOTAL_KEY;
  console.log('API Key:', apiKey);
  console.log('Hash to check:', hash);

  console.log('Retrieving hash analysis result from VirusTotal...');
  const resultResponse = await fetch(`https://www.virustotal.com/api/v3/files/${hash}`, {
    method: "GET",
    headers: { "x-apikey": apiKey }
  });

  console.log('Result Response Status:', resultResponse.status);

  if (!resultResponse.ok) {
    console.error('Failed to retrieve hash analysis result:', resultResponse.statusText);
    return { error: "Failed to retrieve hash analysis result." };
  }

  const { data: analysisData } = await resultResponse.json();
  console.log('Analysis Data:', analysisData);

  return analysisData; // Return the full analysis data for better debugging
}
