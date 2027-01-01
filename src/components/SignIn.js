import styles from "./SignIn.module.css";
import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Web3 from "web3";
import axios from "axios";

const SignIn = ({ onClose }) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const navigate = useNavigate();

  const connectToMetaMask = async (event) => {
    event.preventDefault();
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const web3 = new Web3(window.ethereum);
        const accs = await web3.eth.getAccounts();
        setAccounts(accs);
        setLoggedIn(true);
        // Call backend to log in with MetaMask
        loginWithMetaMask(accs[0]);
        navigate("/upload-doc");
      } catch (error) {
        console.error(error);
      }
    } else {
      alert("MetaMask not detected!");
    }
  };

  const loginWithMetaMask = async (address) => {
    try {
      const response = await axios.post("/api/login", { address });
      console.log(response.data); // You can handle the response data accordingly
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.signIn}>
      <img
        className={styles.imageIcon}
        loading="eager"
        alt=""
        src="/image@2x.png"
      />
      <main className={styles.column}>
        <div className={styles.content}>
          <div className={styles.sectionTitle}>
            <h1 className={styles.welcomeBack}>Welcome back</h1>
            <h3 className={styles.pleaseSelectYour}>
              Please Select Your Wallet
            </h3>
          </div>
          <form className={styles.form}>
            <button className={styles.button} onClick={connectToMetaMask}>
              <div className={styles.metamaskBtnFrame}>
                <img
                  className={styles.metamaskIcon}
                  loading="eager"
                  alt=""
                  src="/metamask.svg"
                />
                <h4 className={styles.metamask}>Metamask</h4>
              </div>
              <h3 className={styles.recommended}>Recommended</h3>
            </button>
            <h3 className={styles.moreWallet}>More Wallet</h3>
            <button className={styles.button1}>
              <img
                className={styles.walletconnectIcon}
                alt=""
                src="/walletconnect.svg"
              />
              <div className={styles.walletconnectWrapper}>
                <h4 className={styles.walletconnect}>WalletConnect</h4>
              </div>
            </button>
            <button className={styles.button2}>
              <div className={styles.coinbaseParent}>
                <img
                  className={styles.coinbaseIcon}
                  alt=""
                  src="/coinbase.svg"
                />
                <h4 className={styles.coinbase}>CoinBase</h4>
              </div>
            </button>
          </form>
        </div>
      </main>
      {/* <div>
        <h1>MetaMask Integration</h1>
        {loggedIn ? (
          <div>
            <p>Logged in with MetaMask</p>
            <p>Accounts: {accounts.join(", ")}</p>
          </div>
        ) : (
          <button onClick={connectToMetaMask}>Connect MetaMask</button>
        )}
      </div> */}
    </div>
  );
};

export default SignIn;
