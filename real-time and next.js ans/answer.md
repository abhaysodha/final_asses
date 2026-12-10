

ans of next.js ques

client-side code is visible in the browser so anyone could copy the key and misuse it.


ans of last F

use a transaction with SELECT .. FOR UPDATE to lock the product row before checking stock. The first customer buys the last unit; the second waits, then sees zero stock and gets an out-of-stock response.
and
stock reduction and order creation happen in the same transaction. if order creation fails, rollback restores the stock.
