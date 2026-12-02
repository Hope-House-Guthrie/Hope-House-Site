const ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdR68piV4cjy3dnmh8GigCH76RnAYHLINcHZv5MQTnYQ_2rJQ/formResponse";

export interface PartnerInquirySubmission {
  contactName: string;
  organization?: string;
  email: string;
  phone: string;
  areasOfInterest?: string;
  message: string;
}

export async function submitPartnerInquiry(
  data: PartnerInquirySubmission,
): Promise<void> {
  const formData = new FormData();

  formData.append("entry.2127069934", data.contactName);

  if (data.organization) {
    formData.append("entry.443307454", data.organization);
  }

  formData.append("entry.28164994", data.email);
  formData.append("entry.1053189156", data.phone);

  if (data.areasOfInterest) {
    formData.append("entry.1281161141", data.areasOfInterest);
  }

  formData.append("entry.1134191747", data.message);

  await fetch(ACTION_URL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  });
}
