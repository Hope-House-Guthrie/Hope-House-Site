const ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd8-U4QluqyxzRUDHsRvBd7uCsFOvQRCeZFeD-sCUHALQHHDA/formResponse";

export interface VolunteerInquirySubmission {
  fullName: string;
  phoneOrEmail: string;
  volunteeringAs: string;
  groupOrOrganization?: string;
  areasOfInterest: string;
  availability: string;
  skillsGroupSizeOrQuestions?: string;
}

export async function submitVolunteerInquiry(
  data: VolunteerInquirySubmission,
): Promise<void> {
  const formData = new FormData();

  formData.append("entry.1721776269", data.fullName);
  formData.append("entry.1450978682", data.phoneOrEmail);
  formData.append("entry.819417050", data.volunteeringAs);

  if (data.groupOrOrganization) {
    formData.append("entry.154069277", data.groupOrOrganization);
  }

  formData.append("entry.1220347166", data.areasOfInterest);
  formData.append("entry.133317792", data.availability);

  if (data.skillsGroupSizeOrQuestions) {
    formData.append("entry.2047253689", data.skillsGroupSizeOrQuestions);
  }

  await fetch(ACTION_URL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  });
}
