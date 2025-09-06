import { functions } from './appwriteConfig';

// IDs for our router functions
const USER_ACTIONS_FUNCTION_ID = 'handleUserActions';
const HANDLE_PAYMENTS_FUNCTION_ID = 'handlePayments';

export const functionsApi = {
  /**
   * Executes the 'applyForTuition' task on the server.
   */
  executeApplyForTuition: async (requestId) => {
    try {
      const payload = JSON.stringify({
        task: 'applyForTuition',
        data: { requestId },
      });

      const response = await functions.createExecution(
        USER_ACTIONS_FUNCTION_ID,
        payload,
        false
      );
      
      const result = JSON.parse(response.response);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    } catch (error) {
      console.error('Failed to execute applyForTuition task:', error);
      throw error;
    }
  },

  /**
   * [ADMIN] Executes the 'updateTutorStatus' task on the server.
   */
  executeUpdateTutorStatus: async ({ tutorId, newStatus }) => {
    try {
      const payload = JSON.stringify({
        task: 'updateTutorStatus',
        data: { tutorId, newStatus },
      });

      const response = await functions.createExecution(
        USER_ACTIONS_FUNCTION_ID,
        payload,
        false
      );
      
      const result = JSON.parse(response.response);
       if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    } catch (error) {
      console.error('Failed to execute updateTutorStatus task:', error);
      throw error;
    }
  },

  /**
   * [ADMIN] Executes the 'matchTutorsToRequest' task on the server.
   */
  executeMatchTutors: async ({ requestId, tutorIds }) => {
    try {
      const payload = JSON.stringify({
        task: 'matchTutorsToRequest',
        data: { requestId, tutorIds },
      });
      
      const response = await functions.createExecution(
        USER_ACTIONS_FUNCTION_ID,
        payload,
        false
      );

      const result = JSON.parse(response.response);
       if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    } catch (error) {
      console.error('Failed to execute matchTutors task:', error);
      throw error;
    }
  },

  /**
   * Calls the backend function to create a new Razorpay order.
   */
  createRazorpayOrder: async ({ bookingId, amount, studentId }) => {
    try {
      const payload = JSON.stringify({
        task: 'create-order',
        data: { bookingId, amount, studentId },
      });
      const response = await functions.createExecution(
        HANDLE_PAYMENTS_FUNCTION_ID,
        payload,
        false
      );
      return JSON.parse(response.response);
    } catch (error) {
      console.error('Failed to create Razorpay order:', error);
      throw error;
    }
  },

  /**
   * Calls the backend function to securely verify a payment.
   */
  verifyRazorpayPayment: async ({ razorpayResponse, bookingId }) => {
    try {
      const payload = JSON.stringify({
        task: 'verify-payment',
        data: { razorpayResponse, bookingId },
      });
      const response = await functions.createExecution(
        HANDLE_PAYMENTS_FUNCTION_ID,
        payload,
        false
      );
      return JSON.parse(response.response);
    } catch (error) {
      console.error('Failed to verify Razorpay payment:', error);
      throw error;
    }
  },
};