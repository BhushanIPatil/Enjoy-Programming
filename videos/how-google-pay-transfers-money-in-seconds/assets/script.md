आपने Google Pay खोला, पाँच सौ रुपये Enter किए, अपना यू पी आई पिन डाला, और कुछ ही Seconds में पैसे दूसरे इंसान के Bank Account में पहुँच गए।

लेकिन इतनी जल्दी पैसे Transfer कैसे हुए?

क्या Google Pay के पास आपका पैसा होता है? दो अलग-अलग Banks आपस में Communication कैसे करते हैं?

और अगर पैसे आपके Account से कट जाएँ, लेकिन सामने वाले को न मिलें, तो क्या होता है?

आज समझते हैं इसके पीछे काम करने वाली Programming और Technology को।

सबसे पहले एक बात समझते हैं।

जब आप अपने Bank Account से Google Pay के जरिए Payment करते हो, तो आपका पैसा Google Pay के पास जमा नहीं होता।

Google Pay एक ऐसा Application है, जो आपके Payment Request को Banking System तक पहुँचाने में मदद करता है।

इसके पीछे काम करता है यू पी आई, यानी Unified Payments Interface।

इसे एन पी सी आई, यानी National Payments Corporation of India ने Develop किया है।

यू पी आई एक ऐसा Payment System है, जिसकी मदद से अलग-अलग Banks के Accounts के बीच तुरंत पैसे Transfer किए जा सकते हैं।

लेकिन Google Pay को कैसे पता चलता है कि पैसे किस Bank Account में भेजने हैं?

इसके लिए यू पी आई में इस्तेमाल होता है Virtual Payment Address, जिसे हम यू पी आई आई डी भी कहते हैं।

आप इसे अपने Bank Account का एक Digital Address समझ सकते हो।

जैसे किसी इंसान को Email भेजने के लिए उसकी Email ID चाहिए, वैसे ही Payment भेजने के लिए उसकी यू पी आई आई डी इस्तेमाल की जा सकती है।

Payment System इस Address से जुड़ी Banking Information को पहचानता है।

इसी वजह से पैसे भेजने के लिए आपको हर बार सामने वाले का Bank Account Number और आई एफ एस सी Code जानने की जरूरत नहीं होती।

अब मान लेते हैं कि आपको राहुल को पाँच सौ रुपये भेजने हैं।

जैसे ही आप Payment शुरू करते हो, Application आपके Payment की जरूरी Information तैयार करता है।

इसमें Amount, Sender और Receiver की Information, और Transaction की एक Unique Identity जैसी Details होती हैं।

अलग-अलग Software Systems के बीच इस Information को Exchange करने के लिए ए पी आई का इस्तेमाल किया जाता है।

Google Pay अपने Partner Banking System के जरिए Payment Request को यू पी आई Network तक पहुँचाता है।

फिर यू पी आई Network इस Request को संबंधित Banks तक पहुँचाने में मदद करता है।

यानी कुछ ही Seconds में कई अलग-अलग Software Systems एक-दूसरे के साथ Communication कर रहे होते हैं।

लेकिन एक जरूरी सवाल है।

अगर किसी को आपका Mobile Number और यू पी आई आई डी पता हो, तो क्या वह आपके Account से पैसे निकाल सकता है?

सिर्फ इतनी Information से नहीं।

Payment को Authorize करने के लिए आपको अपना यू पी आई पिन Enter करना पड़ता है।

आपका पिन Secure तरीके से Banking System तक पहुँचाया जाता है, जहाँ उसकी Verification होती है।

अगर पिन गलत है, तो Transaction Reject हो सकती है।

इस Process में Authentication और Encryption जैसी Security Techniques महत्वपूर्ण भूमिका निभाती हैं।

और याद रखना, किसी से पैसे Receive करने के लिए अपना यू पी आई पिन डालने की जरूरत नहीं होती।

अब आते हैं सबसे Interesting हिस्से पर।

जब आप पाँच सौ रुपये Transfer करते हो, तो कोई Physical पैसा एक Bank से दूसरे Bank तक नहीं जाता।

Banks अपने Digital Records में आपके Account Balance और Transactions की Information Maintain करते हैं।

मान लेते हैं कि आपके Account में दस हजार रुपये हैं और राहुल के Account में दो हजार रुपये हैं।

Payment Request मिलने के बाद आपका Bank जरूरी Validations करता है।

जैसे आपके Account में पर्याप्त Balance है या नहीं, और Transaction Authorize हुई है या नहीं।

सब कुछ सही होने पर आपके Account से पाँच सौ रुपये Debit किए जाते हैं।

फिर Receiver के Bank में पाँच सौ रुपये Credit किए जाते हैं।

अब आपके Account में नौ हजार पाँच सौ रुपये और राहुल के Account में दो हजार पाँच सौ रुपये हैं।

इन Digital Records में बदलाव होने से आपको पैसे Transfer होने का अनुभव मिलता है।

लेकिन यहाँ एक Programming Problem है।

मान लो आपने पाँच सौ रुपये का Payment किया। Bank ने पैसे Debit कर दिए, लेकिन Network Problem की वजह से Application को Response नहीं मिला।

अब अगर वही Request दोबारा भेजी जाए, तो क्या आपके Account से फिर पाँच सौ रुपये कटेंगे?

ऐसी Problems को Handle करने के लिए Payment Systems में एक महत्वपूर्ण Concept इस्तेमाल किया जाता है, जिसे कहते हैं आइडेम्पोटेंसी।

Transaction की Unique Identity और उसके Status की मदद से System पहचान सकता है कि यह Payment पहले ही Process हो चुकी है।

इससे एक ही Transaction को गलती से दो बार Process होने से रोकने में मदद मिलती है।

कभी-कभी ऐसा होता है कि आपके Account से पैसे कट जाते हैं, लेकिन Receiver को तुरंत नहीं मिलते।

ऐसा क्यों होता है?

क्योंकि यह पूरी Process किसी एक Server या एक Database पर नहीं चल रही होती।

इसमें कई अलग-अलग Banking Systems और Networks शामिल होते हैं।

इसे हम Distributed System के एक उदाहरण के रूप में समझ सकते हैं।

अगर किसी System से समय पर Confirmation नहीं मिलता, तो Transaction Pending दिखाई दे सकती है।

बाद में Transaction Status Check करके पता लगाया जाता है कि Payment सफल हुई है या नहीं।

अगर Receiver को पैसे Credit नहीं हो पाते, तो निर्धारित Process के अनुसार पैसे वापस करने के लिए Reversal किया जा सकता है।

अब एक ऐसी बात समझते हैं, जो बहुत कम लोगों को पता होती है।

आपके Bank Account में पैसे तुरंत Credit हो सकते हैं, लेकिन इसका मतलब यह नहीं है कि दोनों Banks के बीच Final Settlement भी उसी समय पूरा हो गया।

मान लो Bank A के Customers ने Bank B के Customers को कुल एक लाख रुपये भेजे।

और Bank B के Customers ने Bank A के Customers को सत्तर हजार रुपये भेजे।

तो Net Settlement में Bank A को Bank B को तीस हजार रुपये देने होंगे।

Customer के Account में Payment तुरंत दिखाई दे सकती है, जबकि Banks के बीच Settlement निर्धारित Cycles के अनुसार होता है।

यह Instant Payment और Interbank Settlement के बीच का अंतर है।

लेकिन इतनी सारी Processes होने के बाद भी Payment कुछ ही Seconds में कैसे हो जाती है?

क्योंकि ये Systems Digital Information Exchange करते हैं, जिसमें Physical पैसे भेजने की जरूरत नहीं होती।

Automated Validations, तेज Network Communication और Efficient Database Operations की मदद से Requests जल्दी Process की जा सकती हैं।

इसके अलावा बड़े Software Systems में Load Balancing और Multiple Servers जैसी Techniques का इस्तेमाल किया जा सकता है।

जिससे बहुत सारे Users की Requests एक ही समय पर Handle की जा सकें।

यानी इसके पीछे सिर्फ एक Application नहीं, बल्कि कई Technologies और Software Systems का पूरा Ecosystem काम कर रहा होता है।

तो अब जब आप Google Pay से पाँच सौ रुपये भेजोगे, तो आपको पता होगा कि उसके पीछे क्या हो रहा है।

Application Payment Request तैयार करता है।

यू पी आई Network उसे सही Banking Systems तक पहुँचाता है।

Bank आपकी Authentication और Balance की Verification करता है।

फिर Sender के Account से पैसे Debit होते हैं और Receiver के Account में Credit होते हैं।

और आखिर में आपको दिखाई देता है Payment Successful।

आपके लिए सिर्फ एक Button Click, लेकिन उसके पीछे काम कर रहे हैं कई Software Systems, Networks और Databases।

इसी तरह रोज इस्तेमाल होने वाली Technologies के पीछे की Programming समझने के लिए Subscribe करें Enjoy Programming।