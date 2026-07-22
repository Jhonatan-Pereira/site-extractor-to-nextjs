"use client";

import { ConfirmModal, type ConfirmModalProps } from "@/shared/components/ui/confirm-modal.component";

export function DeleteConfirmModal(props: Omit<ConfirmModalProps, "danger">) {
  return <ConfirmModal {...props} danger confirmLabel={props.confirmLabel ?? "Delete"} />;
}
