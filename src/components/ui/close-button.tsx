import type { ButtonProps as ChakraCloseButtonProps } from "@chakra-ui/react";
import { IconButton as ChakraIconButton } from "@chakra-ui/react";
import React from "react";
import { LuX } from "react-icons/lu";

export type CloseButtonProps = ChakraCloseButtonProps & {
  ref?: React.Ref<HTMLButtonElement>;
};

export function CloseButton(props: CloseButtonProps) {
  return (
    <ChakraIconButton variant="ghost" aria-label="Close" {...props}>
      {props.children ?? <LuX />}
    </ChakraIconButton>
  );
}
