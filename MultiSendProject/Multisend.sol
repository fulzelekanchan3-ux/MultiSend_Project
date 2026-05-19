// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MultiSend {

    event Sent(address recipient, uint amount);

    function sendEther(address payable[] memory recipients) public payable {

        require(recipients.length > 0, "Recipient list empty");

        uint amountPerRecipient = msg.value / recipients.length;

        require(amountPerRecipient > 0, "Insufficient Ether");

        for(uint i = 0; i < recipients.length; i++) {

            (bool success, ) = recipients[i].call{value: amountPerRecipient}("");

            require(success, "Transfer failed");

            emit Sent(recipients[i], amountPerRecipient);
        }
    }
}