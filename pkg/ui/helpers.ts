import { UiNode, UiNodeInputAttributes } from "@ory/client";
import { FormEvent, MouseEvent } from "react";
import { NextRouter } from "next/router";

export type ValueSetter = (
  value: string | number | boolean | undefined,
) => Promise<void>;

export type FormDispatcher = (
  e: FormEvent<HTMLFormElement> | MouseEvent,
) => Promise<void>;

export interface NodeInputProps {
  node: UiNode;
  attributes: UiNodeInputAttributes;
  value: any;
  disabled: boolean;
  dispatchSubmit: FormDispatcher;
  setValue: ValueSetter;
}
// Copyright © 2023 Ory Corp
// SPDX-License-Identifier: Apache-2.0

export const SetUriFlow = (router: NextRouter, id: string) => {
  // Check that current query flow id does not match requested one - pushing will trigger useEffect if router bound
  if (router.query.flow == id) {
    return;
  }

  router.push(`${router.pathname}?flow=${id}`, undefined, { shallow: true });
};
