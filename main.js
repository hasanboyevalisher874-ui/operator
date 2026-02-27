// Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni juft sonвЂќ.

let A = 10;
console.log(A % 2 === 0);

//====================================

// Boolean2. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring:
// "A >= 0 yoki B <-2"

let A1 = -3;
let B = -5;
console.log(A >= 0 || B < -2);

//======================================

// Boolean3. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "B soni A va C sonlari orasida yotadi".

let AA = 1;
let BB = 4;
let C = 7;
console.log((AA < BB && BB < C) || (C < BB && BB < AA));

//==========================================================

// Boolean4. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlari toq sonlar".

let A2 = 5;
let B2 = 9;
console.log(A2 % 2 !== 0 && B2 % 2 !== 0);

//=================================================

// Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning hech bo'lmaganda bittasi toq son".

let A3 = 3;
let B4 = 8;
console.log(A3 < B4 || B4 % 2 !== 0);

//===================================================

// Boolean6. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning faqat bittasi toq son".

let AAA = 10;
let BBB = 5;
console.log(
  (AAA % 2 !== 0 && BBB % 2 === 0) || (AAA % 2 === 0 && BBB % 2 !== 0),
);

//===============================================================================

// Boolean7. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning har biri musbat".

let A4 = 2;
let B5 = 3;
let C2 = 5;
console.log(A4 > 0 && B5 > 0 && C2 > 0);

//================================================

// Boolean8. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlaridan faqat bittasi musbat son".

let A5 = -3;
let B6 = 4;
let C3 = -5;
console.log(
  (A5 > 0 && B6 <= 0 && C3 <= 0) ||
    (A5 <= 0 && B6 > 0 && C3 <= 0) ||
    (A5 <= 0 && B6 <= 0 && C3 > 0),
);

//===========================================

// Boolean9. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlardan faqat ikkitasi musbat son".

let A6 = 5;
let B7 = -6;
let C4 = 7;
console.log(
  (A6 > 0 && B7 > 0 && C4 <= 0) ||
    (A6 > 0 && B7 <= 0 && C4 > 0) ||
    (A6 <= 0 && B7 <= 0 && C4 > 0),
);

//==========================================

// Boolean10. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son ikki xonali juft son".

let num12 = 28;
console.log(num12 >= 12 && num12 <= 99 && num12 % 2 === 0);

//======================================================

// Boolean11. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son uch xonali toq".

let num10 = 230;
console.log(num10 >= 100 && num10 <= 999 && num10 % 2 == 0);

//==================================================================

// Boolean12. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi".

let A7 = 7;
let B8 = -7;
let C5 = 8;
console.log(A7 === -B8 || A7 === -C5 || B8 === -C5);

//===========================================================

// Boolean13. Uch xonali son berilgan. Jumlani rostlikka tekshiring: вЂњUshbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan".

let n14 = 122;
let a14 = Math.floor(n14 / 100);
let b14 = Math.floor((n14 / 10) % 10);
let c14 = n14 % 10;
console.log(a14 <= b14 && b14 <= c14);

//========================================

// Boolean14. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega".

let n15 = 322;
let a15 = Math.floor(n15 / 100);
let b15 = Math.floor((n15 / 10) % 10);
let c15 = n15 % 10;
console.log((a15 <= b15 && b15 <= c15) || (a15 >= b15 && b15 >= c15));

//==========================================================================

// // Boolean15. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil".

let n16 = 150;
let a16 = Math.floor(n16 / 100);
let b16 = n16 % 10;
console.log(a16 !== b16);
