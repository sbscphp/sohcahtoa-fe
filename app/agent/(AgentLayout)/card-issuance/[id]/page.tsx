"use client";

import { useState } from "react";
import { Anchor, Card, Divider, Group, Stack, Text } from "@mantine/core";
import { useParams, useRouter } from "next/navigation";
import { DetailItem } from "@/app/admin/_components/DetailItem";
import { CustomButton } from "@/app/admin/_components/CustomButton";
import { CardStatusBadge } from "../_components/CardStatusBadge";
import { CardTransactionsModal } from "../_components/CardTransactionsModal";
import { CardPickedUpModal, ConfirmPickUpModal } from "../_components/PickUpModals";
import { useIssuedCards } from "../hooks/useIssuedCards";
import { formatIssuedAmount, formatIssuedDate, formatIssuedDateTime } from "../_lib/format";

const LIST_PATH = "/agent/card-issuance";

export default function ViewIssuedCardPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { getCard, confirmPickUp } = useIssuedCards();
  const card = getCard(params?.id ?? "");

  const [transactionsOpen, setTransactionsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pickedUpOpen, setPickedUpOpen] = useState(false);

  const breadcrumbs = (
    <Group gap="xs">
      <Anchor
        href={LIST_PATH}
        size="sm"
        c="dimmed"
        onClick={(e) => {
          e.preventDefault();
          router.push(LIST_PATH);
        }}
      >
        Card Issuance
      </Anchor>
      <Text size="sm" c="dimmed">
        /
      </Text>
      <Text size="sm" fw={500}>
        View Issued Card
      </Text>
    </Group>
  );

  if (!card) {
    return (
      <div className="space-y-6">
        {breadcrumbs}
        <Card radius="md" padding="lg" withBorder>
          <Text fw={600} size="lg" mb="xs">
            Card not found
          </Text>
          <Text size="sm" c="dimmed" mb="md">
            This issued card doesn’t exist or is no longer available.
          </Text>
          <CustomButton buttonType="secondary" onClick={() => router.push(LIST_PATH)}>
            Back to Card Issuance
          </CustomButton>
        </Card>
      </div>
    );
  }

  const lastTransaction = card.transactions.at(-1);
  const isPending = card.collectionStatus === "Pending";

  return (
    <div className="space-y-6">
      {breadcrumbs}

      <Card radius="md" padding="lg" withBorder>
        <Group justify="space-between" align="flex-start" mb="md">
          <div>
            <Text fw={700} size="xl" mb="xs">
              Card ID: {card.cardId}
            </Text>
            <Group gap="sm">
              <Text size="sm" c="dimmed">
                Date Issued: {formatIssuedDateTime(card.dateIssued)}
              </Text>
              <CardStatusBadge status={card.collectionStatus} />
            </Group>
          </div>

          <Group gap="xs">
            <CustomButton buttonType="secondary" onClick={() => setTransactionsOpen(true)}>
              View Transaction
            </CustomButton>
            {isPending && (
              <CustomButton buttonType="primary" onClick={() => setConfirmOpen(true)}>
                Confirm Pick Up
              </CustomButton>
            )}
          </Group>
        </Group>

        <Divider my="md" />

        <Stack gap="md">
          <Text fw={600} size="sm" c="orange">
            Card Details
          </Text>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <DetailItem label="Card ID" value={card.cardId} />
            <DetailItem label="Expiry Date" value={card.expiryDate} />
            <DetailItem label="CVV" value={card.cvv} />
            <DetailItem label="Pick Up Date" value={formatIssuedDate(card.pickUpDate)} />
            <DetailItem label="Card Owner" value={card.customerName} />
            <DetailItem label="Owner Phone Number" value={card.customerPhone} />
            <DetailItem label="Pick Up" value={card.pickUpLocation} />
            <DetailItem label="Agent" value={isPending ? "-" : card.agentName} />
            <DetailItem label="Currency" value={card.currency} />
            <DetailItem label="Amount Issued" value={formatIssuedAmount(card.amount, card.currency)} />
            <DetailItem label="Transactions" value={String(card.transactions.length)} />
            <DetailItem label="Last Transaction" value={lastTransaction ? formatIssuedDate(lastTransaction.date) : "-"} />
          </div>
        </Stack>
      </Card>

      <CardTransactionsModal
        opened={transactionsOpen}
        onClose={() => setTransactionsOpen(false)}
        transactions={card.transactions}
      />
      <ConfirmPickUpModal
        opened={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          confirmPickUp(card.id);
          setConfirmOpen(false);
          setPickedUpOpen(true);
        }}
      />
      <CardPickedUpModal
        opened={pickedUpOpen}
        onClose={() => setPickedUpOpen(false)}
        cardNumber={card.cardNumber}
        onViewIssuance={() => router.push(LIST_PATH)}
      />
    </div>
  );
}
