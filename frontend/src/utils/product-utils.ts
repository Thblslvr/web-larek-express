
<<<<<<< HEAD
export function addSpacesToNumber(num: number) {
=======
export function addSpacesToNumber(num:number) {
>>>>>>> d73b935 (Initialize admin)
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
