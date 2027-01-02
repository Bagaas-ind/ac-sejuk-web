# Service request data flow

The service form prepares a WhatsApp message and opens the WhatsApp destination. The README states that requests are not stored in an application database.

## Information entered
The form may include a customer's name, phone number, service type, AC capacity, unit count, address, and notes. Treat all of these fields as personal information.

## Handling expectations
- Validate required fields before composing the message.
- Encode message text when building the WhatsApp URL.
- Do not log full addresses or phone numbers in browser analytics.
- Make it clear that submitting the form opens WhatsApp; it does not create a server-side booking.
- Use an official business WhatsApp number and verify it before deployment.
- Avoid placing customer information in query strings sent to unrelated analytics or third-party services.

This document describes the expected flow; verify the implementation before making privacy claims to customers.

## Form quality checks

Before publishing a form change, verify required-field feedback, phone-number formatting, message encoding for spaces and non-ASCII text, and behavior when WhatsApp cannot be opened. Preserve the entered values when validation fails so the customer does not need to retype the request.

Keep the confirmation copy accurate: opening WhatsApp is a handoff to the customer, not proof that the business received or accepted a service request.