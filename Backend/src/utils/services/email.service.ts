import { Resend } from "resend";
import { env } from "../../config/env.js";

const resend = env.resendApiKey ? new Resend(env.resendApiKey) : null;

export interface SendReportEmailResult {
  sent: boolean;
  mode: "resend" | "dev-preview";
}

export async function sendReportEmail(params: {
  to: string;
  reportUrl: string;
  monthlySavings: number;
  annualSavings: number;
  alertOnly: boolean;
}): Promise<SendReportEmailResult> {
  const subject = params.alertOnly
    ? "Price-drop alerts enabled for your LLM stack — TokenTrim by Meterline"
    : `Your LLM Cost Report: Save $${params.annualSavings.toLocaleString()}/year`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
      <h2 style="margin-bottom: 8px;">TokenTrim by Meterline</h2>
      <p style="color: #475569; margin-top: 0;">Your deterministic LLM cost breakdown is ready.</p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin: 20px 0;">
        <div style="font-size: 13px; color: #64748b;">Estimated Potential Savings</div>
        <div style="font-size: 28px; font-weight: 700; color: #059669; margin-top: 4px;">
          $${params.monthlySavings.toLocaleString()}/mo ($${params.annualSavings.toLocaleString()}/yr)
        </div>
      </div>
      <p>
        <a href="${params.reportUrl}" style="display: inline-block; background: #059669; color: #ffffff; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-weight: 600;">
          View Your Public Report
        </a>
      </p>
      <p style="font-size: 12px; color: #94a3b8; margin-top: 24px;">
        Note: Your email and company name are stripped from the public report URL.
      </p>
    </div>
  `;

  if (!resend) {
    console.log(`[email:dev-preview] To: ${params.to} | Subject: ${subject} | URL: ${params.reportUrl}`);
    return { sent: false, mode: "dev-preview" };
  }

  await resend.emails.send({
    from: env.resendFromEmail,
    to: params.to,
    subject,
    html,
  });

  return { sent: true, mode: "resend" };
}
