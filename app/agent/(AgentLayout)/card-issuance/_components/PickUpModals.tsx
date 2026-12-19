"use client";

import type { ReactNode } from "react";
import { Modal } from "@mantine/core";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { CustomButton } from "@/app/admin/_components/CustomButton";

function ModalShell({
  opened,
  onClose,
  icon,
  title,
  message,
  children,
}: Readonly<{ opened: boolean; onClose: () => void; icon: ReactNode; title: string; message: string; children: ReactNode }>) {
  return (
    <Modal opened={opened} onClose={onClose} centered withCloseButton={false} radius="lg" size="sm">
      <div className="space-y-5 pb-2 text-center">
        <div className="flex justify-center">{icon}</div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-body-heading-300">{title}</h2>
          <p className="text-sm text-body-text-100">{message}</p>
        </div>
        <div className="space-y-3">{children}</div>
      </div>
    </Modal>
  );
}

interface ConfirmProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmPickUpModal({ opened, onClose, onConfirm }: Readonly<ConfirmProps>) {
  return (
    <ModalShell
      opened={opened}
      onClose={onClose}
      icon={
        <span className="flex size-14 items-center justify-center rounded-full bg-orange-100">
          <TriangleAlert className="size-6 text-primary-400" />
        </span>
      }
      title="Confirm Pick Up?"
      message="Are you sure you want to confirm this card pick up? This action cannot be reversed, kindly confirm the customer’s identity and other transaction information."
    >
      <CustomButton buttonType="primary" fullWidth size="lg" radius="xl" onClick={onConfirm}>
        Yes, Confirm
      </CustomButton>
      <CustomButton buttonType="secondary" fullWidth size="lg" radius="xl" onClick={onClose}>
        No, Close
      </CustomButton>
    </ModalShell>
  );
}

interface PickedUpProps {
  opened: boolean;
  onClose: () => void;
  cardNumber: string;
  onViewIssuance: () => void;
}

export function CardPickedUpModal({ opened, onClose, cardNumber, onViewIssuance }: Readonly<PickedUpProps>) {
  return (
    <ModalShell
      opened={opened}
      onClose={onClose}
      icon={<CircleCheck className="size-14 text-green-600" strokeWidth={1.5} />}
      title="Card Picked Up"
      message={`You have successfully confirmed that Card ${cardNumber} has been picked up by the owner.`}
    >
      <CustomButton buttonType="primary" fullWidth size="lg" radius="xl" onClick={onViewIssuance}>
        View Card Issuance
      </CustomButton>
      <CustomButton buttonType="secondary" fullWidth size="lg" radius="xl" onClick={onClose}>
        No, Close
      </CustomButton>
    </ModalShell>
  );
}
