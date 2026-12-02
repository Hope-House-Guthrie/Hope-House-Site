const ACTION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfV5LKIlFdeqdNRkEy86mvTHwf1xS57GdNewVfCE5lBNbHrfQ/formResponse";

export interface ClientInquirySubmission {
  fullName: string;
  /** YYYY-MM-DD */
  dateOfBirth: string;
  phoneOrEmail: string;
  preferredContact: string;
  whoNeedsShelter: string;
  numberOfChildren: string;
  whenIsShelterNeeded: string;
  vaccinationAgreement: string;
  additionalNotes?: string;
}

export async function submitClientInquiry(
  data: ClientInquirySubmission,
): Promise<void> {
  const formData = new FormData();

  formData.append("entry.1581131890", data.fullName);
  formData.append("entry.1205960377", data.dateOfBirth);
  formData.append("entry.1389486234", data.phoneOrEmail);
  formData.append("entry.1502843637", data.preferredContact);
  formData.append("entry.1364600248", data.whoNeedsShelter);
  formData.append("entry.2081514291", data.numberOfChildren);
  formData.append("entry.482790972", data.whenIsShelterNeeded);
  formData.append("entry.1595859936", data.vaccinationAgreement);

  if (data.additionalNotes) {
    formData.append("entry.1410455404", data.additionalNotes);
  }

  await fetch(ACTION_URL, {
    method: "POST",
    mode: "no-cors",
    body: formData,
  });
}
