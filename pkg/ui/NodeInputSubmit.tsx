import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { getNodeLabel } from "@ory/integrations/ui";
import { NodeInputProps } from "./helpers";

export function NodeInputSubmit<T>({
  node,
  attributes,
  disabled,
}: Readonly<NodeInputProps>) {
  return (
    <>
      <button
        className={cn(buttonVariants())}
        name={attributes.name}
        value={attributes.value || ""}
        disabled={attributes.disabled || disabled}
      >
        {disabled && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}

        {getNodeLabel(node)}
      </button>
    </>
  );
}
