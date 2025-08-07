import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { Flow } from "@/pkg";
import { handleFlowError } from "@/pkg/errors";
import ory from "@/pkg/sdk";
import { RecoveryFlow, UpdateRecoveryFlowBody } from "@ory/client";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";

export const metadata: Metadata = {
  title: "Authentication",
  description: "Authentication forms built using the components.",
};

export default function RecoveryForm() {
  const [flow, setFlow] = useState<RecoveryFlow>();
  const [user, SetUser] = React.useState<any>(null);
  // Get ?flow=... from the URL
  const router = useRouter();

  const searchParams = useSearchParams();

  const returnTo = String(searchParams?.get("return_to") || "");
  const flowId = String(searchParams?.get("flow") || "");
  const refresh = Boolean(searchParams?.get("refresh"));
  const aal = String(searchParams?.get("aal") || "");

  useEffect(() => {
    // If the router is not ready yet, or we already have a flow, do nothing.
    if (!router || flow) {
      return;
    }

    // If ?flow=.. was in the URL, we fetch it
    if (flowId) {
      ory
        .getRecoveryFlow({ id: String(flowId) })
        .then(({ data }) => {
          setFlow(data);
        })
        .catch(handleFlowError(router, "recovery", setFlow));
      return;
    }

    // Otherwise we initialize it
    ory
      .createBrowserRecoveryFlow({
        returnTo: String(returnTo || ""),
      })
      .then(({ data }) => {
        setFlow(data);
      })
      .catch(handleFlowError(router, "recovery", setFlow));
    // .catch((err: AxiosError) => {
    //   // If the previous handler did not catch the error it's most likely a form validation error
    //   if (err.response?.status === 400) {
    //     // Yup, it is!
    //     setFlow(err.response?.data)
    //     return
    //   }

    //   return Promise.reject(err)
    // })
    getCurrentUser().then((data) => {
      SetUser(data);
    });
  }, [flowId, router, returnTo, flow, user]);
  // useEffect(() => {

  // }, []);
  const onSubmit = (values: UpdateRecoveryFlowBody) =>
    ory
      .updateRecoveryFlow({
        flow: String(flow?.id),
        updateRecoveryFlowBody: values,
      })
      .then(({ data }) => {
        // Form submission was successful, show the message to the user!
        setFlow(data);
      })
      .catch(handleFlowError(router, "recovery", setFlow))
      .catch((err: any) => {
        console.log(err.response);
        switch (err.response?.status) {
          case 400:
            // Status code 400 implies the form validation had an error
            setFlow(err.response?.data);
            return;
        }

        throw err;
      });
  return (
    <>
      <div className="md:hidden">
        <Image
          src="/examples/authentication-light.png"
          width={1280}
          height={843}
          alt="Authentication"
          className="block dark:hidden"
        />
        <Image
          src="/examples/authentication-dark.png"
          width={1280}
          height={843}
          alt="Authentication"
          className="hidden dark:block"
        />
      </div>
      <div className="container relative hidden h-[800px] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        <Link
          href="/examples/authentication"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "absolute right-4 top-4 md:right-8 md:top-8",
          )}
        >
          Recovery
        </Link>

        <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
          <div className="absolute inset-0 bg-primary" />
          <div className="relative z-20 flex items-center text-lg font-medium">
            <Image
              src="/demandamp_logo.webp"
              width={190}
              height={35}
              alt={"logo image"}
            />
          </div>
          <div className="relative z-20 mt-auto">
            {/* <blockquote className="space-y-2">
              <p className="text-lg">
                &ldquo;This library has saved me countless hours of work and
                helped me deliver stunning designs to my clients faster than
                ever before.&rdquo;
              </p>
              <footer className="text-sm">Sofia Davis</footer>
            </blockquote> */}
          </div>
        </div>
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:max-w-lg">
            <Card>
              <CardHeader className="space-y-1">
                <CardTitle className="text-center text-2xl">
                  Recover your account
                </CardTitle>
                <CardDescription className="text-center"></CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Flow onSubmit={onSubmit} flow={flow} />
              </CardContent>
              <CardFooter className="flex flex-col">
                {/* <Button className="w-full">Login</Button>
                  <p className="mt-2 text-xs text-center text-gray-700">
                    {" "}
                    Don't have an account?{" "}
                    <span className=" text-blue-600 hover:underline">
                      Sign up
                    </span>
                  </p> */}
              </CardFooter>
            </Card>

            {/* <p className="px-8 text-center text-sm text-muted-foreground">
              By clicking continue, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p> */}
          </div>
        </div>
      </div>
    </>
  );
}
