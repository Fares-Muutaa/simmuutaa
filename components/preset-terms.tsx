import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog_terms";

export function PresetTerms() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="ml-0" variant="link">
          Terms and condtions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[475px]">
        <DialogHeader>
          <DialogTitle className="text-3xl">Data Disclaimer</DialogTitle>
          <DialogDescription>
            <p className="mb-3">
              The data product (Forecasts) is provided
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              "as-is, and innovations MUUTAA Inc. makes no warranty, either
              express or implied, including but not limited to, warranties of
              merchantability and fitness for a particular purpose. In no event
              will innovations MUUTAA Inc. be liable for any direct, special,
              indirect, consequential or other damages, however caused.
            </p>

            <p className="mb-3">
              NOTICE: Innovations MUUTAA Inc is not the responsible party for
              uploading the Data and the responsible party warrants that the
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              uploaded Data will not include any of the following "Prohibited
              Identifiers Names; postal address information other than town,
              cities, states and zip codes, telephone and fax numbers; email
              addresses, URLS and IP addresses; social security numbers;
              certificate and license numbers; vehicle identification numbers:
              device identifiers and serial numbers, biometric identifiers (such
              as voice and fingerprints); and full face photographs or
              comparable images.{" "}
            </p>

            <p className="mb-3">
              {" "}
              By uploading the data you provide innovations MUUTAA inc the
              consent to use that data for the purpose of providing you with the
              anticipated resulting data (Forecasts) MUUTAA can use the uploaded
              data for general algorithmic training purposes not specifically
              related to the anticipated resulting data.
            </p>

            <p className="">
              {" "}
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              Refer to MUUTAA's privacy policy at:{" "}
              <a
                href="https://muutaa.com/privacy/"
                target="_blank"
                className="font-medium text-blue-600 underline hover:text-blue-700 hover:no-underline dark:text-blue-500 dark:hover:text-blue-600"
              >
                https://muutaa.com/privacy/{" "}
              </a>{" "}
              {/* eslint-disable-next-line react/no-unescaped-entities */}
              Refer to MUUTAA.com's terms of use:{" "}
              <a
                href="https://muutaa.com/legal/"
                target="_blank"
                className="font-medium text-blue-600 underline hover:text-blue-700 hover:no-underline dark:text-blue-500 dark:hover:text-blue-600"
              >
                https://muutaa.com/legal/{" "}
              </a>
            </p>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button type="submit">Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
