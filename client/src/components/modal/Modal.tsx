import { Button, Modal, Spinner } from "flowbite-react";
import React, { FC, useEffect, useState } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useAppSelector } from "../../redux/store";

interface LMModalProps {
  title: string;
  confirmEvent: () => void;
  showModal: boolean;
  handleClose: () => void;
}

export const LMModal: FC<LMModalProps> = ({
  title,
  confirmEvent,
  showModal,
  handleClose,
}) => {
  //   const [showModal, setShowModel] = useState<boolean>(false);
  const { partLoading } = useAppSelector((state) => state.global);
  const handleConfirm = async () => {
    await confirmEvent();
    handleClose();
  };
  return (
    <Modal show={showModal} onClose={handleClose} popup size="md">
      <Modal.Header></Modal.Header>
      <Modal.Body>
        <div className="text-center">
          <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
          <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
            {title}
          </h3>
          <div className="flex justify-center gap-4">
            <Button
              color="failure"
              onClick={handleConfirm}
              disabled={partLoading}
            >
              {partLoading ? (
                <>
                  <Spinner size="sm" />
                  <span className="pl-3">loading...</span>
                </>
              ) : (
                " Yes, I'm sure"
              )}
            </Button>
            <Button color="gray" onClick={handleClose}>
              No, cancel
            </Button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};
