const contractAddress = "0x1f174F40253732b43D7181928Bc5b41cfFFbe6Ee";

const abi =[
	{
		"inputs": [
			{
				"internalType": "address payable[]",
				"name": "recipients",
				"type": "address[]"
			}
		],
		"name": "sendEther",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "Sent",
		"type": "event"
	}
];

let web3;
let contract;
let accounts;

window.onload = async () => {

if(window.ethereum){

web3 = new Web3(window.ethereum);

await window.ethereum.request({
method:'eth_requestAccounts'
});

accounts = await web3.eth.getAccounts();

contract = new web3.eth.Contract(
abi,
contractAddress
);
}
};

async function sendEther(){

const addresses = document
.getElementById("addresses")
.value
.split(",")
.map(a => a.trim());

const amount =
document.getElementById("etherAmount").value;

const status =
document.getElementById("status");

try{

status.innerHTML="⏳ Waiting for MetaMask confirmation...";
status.style.color="#facc15";

const tx = await contract.methods
.sendEther(addresses)
.send({
from:accounts[0],
value:web3.utils.toWei(amount,'ether')
});

status.innerHTML="🔄 Processing on blockchain...";
status.style.color="#38bdf8";

if(tx.status){

status.innerHTML="✅ Transaction Successful!";
status.style.color="#22c55e";

document.getElementById("addresses").value="";
document.getElementById("etherAmount").value="";
}

}
catch(error){

status.innerHTML="❌ Transaction Failed";
status.style.color="#ef4444";

console.log(error);
}
}