import crypto from 'crypto';
import axios from 'axios';

// Easebuzz Configuration
const EASEBUZZ_KEY = process.env.EASEBUZZ_KEY;
const EASEBUZZ_SALT = process.env.EASEBUZZ_SALT;
const EASEBUZZ_ENV = process.env.EASEBUZZ_ENV || 'test';
const EASEBUZZ_BASE_URL = EASEBUZZ_ENV === 'prod'
  ? 'https://pay.easebuzz.in'
  : 'https://testpay.easebuzz.in';

/**
 * Generate hash for Easebuzz payment request
 */
function generateHash(data, salt) {
  const hashString = `${data.key}|${data.txnid}|${data.amount}|${data.productinfo}|${data.firstname}|${data.email}|${data.udf1}|${data.udf2}|${data.udf3}|${data.udf4}|${data.udf5}||||||${salt}`;
  return crypto.createHash('sha512').update(hashString).digest('hex');
}

/**
 * Create payment transaction
 */
export async function createPaymentTransaction(paymentData) {
  try {
    console.log('🔐 Creating Easebuzz payment transaction...');

    // Generate unique transaction ID
    const txnid = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;

    // Prepare payment request data
    const paymentRequest = {
      key: EASEBUZZ_KEY,
      txnid: txnid,
      amount: paymentData.amount || '199',
      productinfo: paymentData.productinfo || 'AI Resume Optimization',
      firstname: paymentData.firstname,
      email: paymentData.email,
      phone: paymentData.phone || '9999999999',
      surl: paymentData.surl || `${process.env.FRONTEND_URL}/payment/success`,
      furl: paymentData.furl || `${process.env.FRONTEND_URL}/payment/failure`,
      udf1: paymentData.udf1 || '',
      udf2: paymentData.udf2 || '',
      udf3: paymentData.udf3 || '',
      udf4: paymentData.udf4 || '',
      udf5: paymentData.udf5 || '',
    };

    // Generate hash
    paymentRequest.hash = generateHash(paymentRequest, EASEBUZZ_SALT);

    console.log('✅ Payment transaction created:', {
      txnid: paymentRequest.txnid,
      amount: paymentRequest.amount,
      email: paymentRequest.email
    });

    return {
      success: true,
      data: paymentRequest,
      payment_url: `${EASEBUZZ_BASE_URL}/pay/${EASEBUZZ_KEY}`,
      txnid: txnid
    };

  } catch (error) {
    console.error('❌ Easebuzz payment error:', error);
    throw new Error(`Payment initialization failed: ${error.message}`);
  }
}

/**
 * Verify payment response
 */
export async function verifyPayment(responseData) {
  try {
    console.log('🔍 Verifying Easebuzz payment...');

    const {
      key, txnid, amount, productinfo, firstname, email,
      udf1, udf2, udf3, udf4, udf5, status, hash
    } = responseData;

    // Generate verification hash
    const reverseHashString = `${EASEBUZZ_SALT}|${status}||||||${udf5}|${udf4}|${udf3}|${udf2}|${udf1}|${email}|${firstname}|${productinfo}|${amount}|${txnid}|${key}`;
    const verificationHash = crypto.createHash('sha512').update(reverseHashString).digest('hex');

    if (hash === verificationHash) {
      console.log('✅ Payment verification successful');
      return {
        success: true,
        status: status,
        txnid: txnid,
        amount: amount
      };
    } else {
      console.log('❌ Payment verification failed - Hash mismatch');
      return {
        success: false,
        message: 'Invalid payment response'
      };
    }

  } catch (error) {
    console.error('❌ Payment verification error:', error);
    return {
      success: false,
      message: error.message
    };
  }
}

/**
 * Get payment status from Easebuzz
 */
export async function getPaymentStatus(txnid) {
  try {
    console.log('📊 Fetching payment status for:', txnid);

    const data = {
      key: EASEBUZZ_KEY,
      txnid: txnid,
      email: '',
      phone: '',
      amount: '199'
    };

    const hashString = `${data.key}|${data.txnid}|${data.amount}|${data.email}|${data.phone}|${EASEBUZZ_SALT}`;
    data.hash = crypto.createHash('sha512').update(hashString).digest('hex');

    const response = await axios.post(
      `${EASEBUZZ_BASE_URL}/transaction/v2.1/retrieve`,
      data
    );

    console.log('✅ Payment status retrieved:', response.data);
    return response.data;

  } catch (error) {
    console.error('❌ Error fetching payment status:', error);
    throw error;
  }
}

export default {
  createPaymentTransaction,
  verifyPayment,
  getPaymentStatus
};
