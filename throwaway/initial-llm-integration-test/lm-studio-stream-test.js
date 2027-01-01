const $ = (id) => document.getElementById(id);

// Read the current values from the form and build the API request.
function createRequest() {
  const baseUrl = $('baseUrl').value.replace(/\/$/, '');

  return {
    url: `${baseUrl}/v1/chat/completions`,
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer lm-studio'
      },
      body: JSON.stringify({
        model: $('model').value,
        messages: [{ role: 'user', content: $('prompt').value }],
        temperature: 0.8,
        stream: true
      })
    }
  };
}

// Convert an unsuccessful HTTP response into a useful error message.
async function ensureSuccessfulResponse(response) {
  if (!response.ok) {
    throw new Error(`${response.status} ${await response.text()}`);
  }
}

function tryParseJSON(string) {
  try {
    return JSON.parse(string);
  } catch {
    return null;
  }
}

// Process the server-sent event stream one chunk at a time.
async function readResponseStream(response, textElement) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  function processLines(lines) {
    const messages = lines
      .filter(line => line.startsWith('data:'))
      .map(line => line.slice(5).trim())
      .filter(line => line && line !== '[DONE]')
      .map(tryParseJSON)
      .filter(message => message !== null);

    for (const message of messages) {
      const delta = message?.choices?.[0]?.delta;
      const deltaString = delta?.reasoning_content || delta?.content || '';
      textElement.textContent += deltaString;
    }
  }

  while (true) {
    const { value, done } = await reader.read();

    if (value) {
      buffer += decoder.decode(value, { stream: true });
      const decodedLines = buffer.split('\n');
      buffer = decodedLines.pop();
      processLines(decodedLines);
    }

    if (done) break;
  }

  // Flush a possible partial UTF-8 character and process the final line.
  buffer += decoder.decode();
  if (buffer.trim()) {
    processLines([buffer]);
  }
}

// Send the prompt and update the UI as the response streams in.
async function sendPrompt() {
  
  const textElement = $('output');
  const statusElement = $('status');
  const sendButton = $('send');

  textElement.textContent = '';
  statusElement.textContent = 'Connecting…';
  sendButton.disabled = true;

  try {
    const request = createRequest();
    const response = await fetch(request.url, request.options);
    await ensureSuccessfulResponse(response);

    statusElement.textContent = 'Streaming…';
    await readResponseStream(response, textElement);
    statusElement.textContent = 'Done';
  } catch (error) {
    statusElement.textContent = 'Error';
    textElement.textContent = error.message;
  } finally {
    sendButton.disabled = false;
  }
}

// Wire the button to the main request handler.
$('send').addEventListener('click', sendPrompt);
