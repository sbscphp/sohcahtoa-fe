"use client";

import { Group, Modal, Stack, Text, UnstyledButton } from "@mantine/core";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { CustomButton } from "@/app/admin/_components/CustomButton";
import { formatLocalDate, formatShortTime } from "@/app/utils/helper/formatLocalDate";
import { formatIssuedAmount } from "../_lib/format";
import type { CardTransaction } from "../_lib/types";

interface Props {
  opened: boolean;
  onClose: () => void;
  transactions: CardTransaction[];
}

/** Same layout as the customer transaction history modal; picking a row opens that transaction. */
export function CardTransactionsModal({ opened, onClose, transactions }: Readonly<Props>) {
  const router = useRouter();

  const goToTransaction = (id: string) => {
    onClose();
    router.push(`/agent/transactions/detail/${id}`);
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={
        <div>
          <Text fw={600} size="xl" mb="xs">
            Card Transactions
          </Text>
          <Text size="sm" c="dimmed">
            Transactions made with this card.
          </Text>
        </div>
      }
      size="lg"
      centered
      radius="lg"
    >
      <Stack gap="lg">
        <div className="max-h-[400px] space-y-4 overflow-y-auto">
          {transactions.length === 0 ? (
            <Text size="sm" c="dimmed">
              No transactions have been made with this card yet.
            </Text>
          ) : null}

          {transactions.map((t) => (
            <Group key={t.id} justify="space-between" className="border-b border-gray-100 py-3 last:border-0">
              <Group gap="md">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                  <RotateCcw size={18} className="text-gray-600" />
                </div>
                <div>
                  <UnstyledButton
                    onClick={() => goToTransaction(t.id)}
                    aria-label={`View transaction ${t.reference}`}
                    className="text-left text-inherit hover:text-primary-400!"
                  >
                    <Text fw={500} size="sm" inherit>
                      {t.reference}
                    </Text>
                  </UnstyledButton>
                  <Text size="xs" c="dimmed">
                    {t.type} • {formatLocalDate(t.date, "d MMM yyyy")} • {formatShortTime(t.date)}
                  </Text>
                </div>
              </Group>
              <Text fw={600} size="sm">
                {formatIssuedAmount(t.amount, t.currency)}
              </Text>
            </Group>
          ))}
        </div>

        <CustomButton buttonType="secondary" fullWidth size="lg" radius="xl" onClick={onClose}>
          Close
        </CustomButton>
      </Stack>
    </Modal>
  );
}
