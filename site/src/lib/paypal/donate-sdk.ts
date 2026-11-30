export interface DonationCompleteParams {
  tx: string; // Transaction ID
  st: string; // Payment status (e.g., "Completed")
  amt: string; // Donation amount
  cc: string; // Currency code (e.g., "USD")
  cm?: string; // Custom message/tracking string
  item_number?: string;
  item_name?: string;
}

export interface DonationButtonOptions {
  env?: "production" | "sandbox";
  hosted_button_id?: string;
  business?: string;
  image?: {
    src: string;
    alt?: string;
    title?: string;
  };
  onComplete?: (params: DonationCompleteParams) => void;
  // Optional overrides supported by standard Donate buttons
  amount?: string | number;
  currency_code?: string;
  item_name?: string;
  item_number?: string;
  no_recurring?: "0" | "1";
}

export interface PayPalDonateNamespace {
  Donation: {
    Button: (options: DonationButtonOptions) => {
      render: (selector: string | HTMLElement) => void;
    };
  };
}

declare global {
  interface Window {
    PayPal?: PayPalDonateNamespace;
  }
}

let donateSdkPromise: Promise<PayPalDonateNamespace> | null = null;

export function loadDonateScript(): Promise<PayPalDonateNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("PayPal Donate SDK can only load in the browser"),
    );
  }

  if (window.PayPal?.Donation) {
    return Promise.resolve(window.PayPal);
  }

  if (!donateSdkPromise) {
    donateSdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://www.paypalobjects.com/donate/sdk/donate-sdk.js";
      script.async = true;

      script.onload = () => {
        if (window.PayPal?.Donation) {
          resolve(window.PayPal);
        } else {
          reject(
            new Error(
              "PayPal Donate SDK loaded, but window.PayPal is undefined",
            ),
          );
        }
      };

      script.onerror = () => {
        donateSdkPromise = null; // Allow retry on failure
        reject(new Error("Failed to load PayPal Donate SDK"));
      };

      document.head.appendChild(script);
    });
  }

  return donateSdkPromise;
}
