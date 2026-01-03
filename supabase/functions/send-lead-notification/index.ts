import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LeadNotificationRequest {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  selected_plan?: string;
}

// Input validation functions
const sanitizeString = (input: string | undefined, maxLength: number): string => {
  if (!input) return "";
  return input
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .trim()
    .slice(0, maxLength);
};

const isValidPhone = (phone: string): boolean => {
  // Bangladesh phone format: 11 digits starting with 01
  const phoneRegex = /^01[0-9]{9}$/;
  return phoneRegex.test(phone.replace(/[^0-9]/g, ""));
};

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
};

const isValidName = (name: string): boolean => {
  return name.length >= 1 && name.length <= 100 && !/[<>{}]/.test(name);
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Only accept POST requests
  if (req.method !== "POST") {
    console.log("Rejected non-POST request:", req.method);
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }

  try {
    const body = await req.json();
    
    // Extract and sanitize inputs
    const name = sanitizeString(body.name, 100);
    const phone = sanitizeString(body.phone, 20);
    const email = sanitizeString(body.email, 255);
    const message = sanitizeString(body.message, 1000);
    const selected_plan = sanitizeString(body.selected_plan, 50);

    // Validate required fields
    if (!name || !isValidName(name)) {
      console.log("Validation failed: Invalid name");
      return new Response(
        JSON.stringify({ error: "Invalid name provided" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!phone || !isValidPhone(phone)) {
      console.log("Validation failed: Invalid phone", phone);
      return new Response(
        JSON.stringify({ error: "Invalid phone number. Must be a valid Bangladesh number." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (email && !isValidEmail(email)) {
      console.log("Validation failed: Invalid email", email);
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Sending lead notification for:", { name, phone, email: email || "not provided", selected_plan });

    // Escape HTML for email content
    const escapeHtml = (str: string) => 
      str.replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = email ? escapeHtml(email) : "Not provided";
    const safeMessage = message ? escapeHtml(message) : "";
    const safePlan = selected_plan ? escapeHtml(selected_plan) : "Not specified";

    // Send notification to admin
    const adminEmailResponse = await resend.emails.send({
      from: "Funneldot <onboarding@resend.dev>",
      to: ["freelancermohib@gmail.com"],
      subject: `🔔 New Lead: ${safeName} - ${safePlan}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #7c3aed; border-bottom: 2px solid #7c3aed; padding-bottom: 10px;">New Lead Received!</h1>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0; color: #333;">Contact Details</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Selected Plan:</strong> ${safePlan}</p>
          </div>
          
          ${safeMessage ? `
          <div style="background: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0; color: #856404;">Message</h2>
            <p style="color: #856404;">${safeMessage}</p>
          </div>
          ` : ""}
          
          <div style="margin-top: 30px; padding: 15px; background: #d4edda; border-radius: 8px;">
            <p style="margin: 0; color: #155724;">
              <strong>Quick Actions:</strong><br>
              📞 <a href="tel:${safePhone}" style="color: #155724;">Call ${safeName}</a><br>
              💬 <a href="https://wa.me/88${phone.replace(/[^0-9]/g, "")}" style="color: #155724;">WhatsApp ${safeName}</a>
            </p>
          </div>
          
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            This email was sent from Funneldot Lead System
          </p>
        </div>
      `,
    });

    console.log("Admin notification sent:", adminEmailResponse);

    // Send confirmation to lead if email provided
    if (email && isValidEmail(email)) {
      const leadEmailResponse = await resend.emails.send({
        from: "Funneldot <onboarding@resend.dev>",
        to: [email],
        subject: "ধন্যবাদ! আমরা আপনার রিকোয়েস্ট পেয়েছি",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #7c3aed;">ধন্যবাদ, ${safeName}!</h1>
            
            <p style="font-size: 16px; line-height: 1.6;">
              আমরা আপনার ওয়েবসাইট বুকিং রিকোয়েস্ট পেয়েছি। আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।
            </p>
            
            ${safePlan !== "Not specified" ? `
            <div style="background: #f0e6ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0;"><strong>আপনার সিলেক্টেড প্ল্যান:</strong> ${safePlan}</p>
            </div>
            ` : ""}
            
            <div style="background: #e8f5e9; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #2e7d32;">এখনই যোগাযোগ করতে চান?</h3>
              <p style="margin-bottom: 0;">
                📞 কল করুন: <a href="tel:+8801333599959" style="color: #2e7d32;">01333599959</a><br>
                💬 WhatsApp: <a href="https://wa.me/8801333599959" style="color: #2e7d32;">01333599959</a>
              </p>
            </div>
            
            <p style="color: #666; font-size: 14px;">
              - Funneldot Team
            </p>
          </div>
        `,
      });

      console.log("Lead confirmation sent:", leadEmailResponse);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending notification:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process request" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);