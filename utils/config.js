module.exports = {

    BO: {

        url: 'https://hammersmith-uat-suspensions.farthestgate.co.uk/bo/control/login',

        username: 'fgladmin',

        password: 't33rtS3!'
    },

    FO: {

        url: 'https://hammersmith-uat-suspensions.farthestgate.co.uk/control/main',

        username: 'sc9542902@gmail.com',

        password: 'Harish@123'
    },
    //Fo order creation data 
    FOOrderData: {
        suspensionReason: 'Access',
        startDate: '15/12/2026',
        endDate: '15/12/2026',
        searchAddress: 'chalkhill road',
         paymentMethod: 'Pay by debit/credit card',
         bayDescription: 'Test '
    },
    orderApproveData: {
        suspensionId: 'HFS002286A',
        
    },
    //Mark as paid data 
  MarkasPaidData: {
    orderId: 'HFS0022826',
    paymentType: 'Pay by debit/credit card',
        paymentRef: 'test 123',
  },
  //bo order creation data
    BOOrderData: {
        customerName: 'Sachin.rathi',
        suspensionReason: 'Access',
        permitNumber: 'test123',
        startDate: '07/12/2026',
        endDate: '07/12/2026',
        searchAddress: 'chalkhill road',
        descriptionText: 'Supercop123',
    },
    
    //user registration data
    registrationData: {
        firstName: 'Pawan',
        lastName: 'rathi',
        contactNumber: '45768976',
        secondaryContactNumber: '3654776',
        companyName: 'onov8',
        email: 'pawan936814@gmail.com',
        password: 'Pass@123',
        repeatPassword: 'Pass@123',
        address: 'W6 9JU',
        repeatEmail: 'pawan936814@gmail.com',
    },
    //FOAmendment data
    foamendmentextendData: {
    suspensionId: 'HFS0022859',
    endDate: '18/12/2026',
    paymentMethod: 'Pay by debit/credit card',
},

foamendmentreduceData: {
    suspensionId: 'HFS0022870',
    endDate: '17/12/2026',
},

// BOAmendment data
boamendmentextendData: {
    orderId: 'HFS0022881',
    endDate: '19/12/2026',
},

boamendmentreduceData: {
    orderId: 'HFS0022881',
    endDate: '18/12/2026',
},

//Signupdata
SignUpData:{
orderId: 'HFS0022826',
vrm:'Goat321',
receiptFile: 'C:\\Users\\manis\\Downloads\\BayReceipt_HFS0016594.pdf',
},
//SignDownData 
SigndownData:{
orderId: 'HFS0022826',
receiptFile: 'C:\\Users\\manis\\Downloads\\BayReceipt_HFS0016594.pdf',

},


//REFUND DATA 
RefundData:{
orderId: 'HFS0018104',


},

//Bulk print DATA 
BulkPrintData:{
orderId: 'HFS0024355',


},
//ORDER REJECT DATA 
orderRejectData:{
orderId: 'HFS0018068',


},


//ORDER Cancel DATA 
orderCancelData:{
orderId: 'HFS0022881',
cancelDate: '10/12/2026',

},

//PRINT INVOICE DATA    // awaiting payment //Approved //Signup
printInvoiceData:{
orderId: 'HFS0018374',


},
//ApproveRenewalData
ApproverenewalData:{
suspensionId: 'HFS0022881',

},
//RejectRenewalData
RejectrenewalData:{
suspensionId: 'HFS0021969',
reasonForRejection:'Not authorised',
},
//ApproveAmendmentData
ApproveAmendmentData:{
suspensionId: 'HFS0022870',

},
//RejectAmendmentData
RejectamendmentData:{
suspensionId: 'HFS0022316',
reasonForRejection: 'not authorised'
},
};