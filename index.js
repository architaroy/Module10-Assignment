//CalculateDifference//

function calculateDifference(a,b){
    return (a - b);
}
console.log(calculateDifference(10,5));

//Is Odd//

function isOdd(num){
    if(num % 2 !== 0){
        return true;
        
        }
        else{
            return false;
        }
    }
    console.log(isOdd(7));

    //Find the Smallest number in an array//

    function findMin(arr){
        return Math.min(...arr);
    }

     console.log(findMin([10, 3, 5, 2, 8, 15]));

    //Filter Even Numbers//

    function filterEvenNumbers(arr){
        return arr.filter(num => num % 2 === 0);
    }

    console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

    //Sort an Array in Descending Order//

    function sortDescending(arr){
        return arr.sort((a,b) => b - a);
    }
     console.log(sortDescending([5, 2, 9, 1, 5, 6]));

    //Lower case//

    function lowercaseFirstletter(str){
        return str. charAt(0).toLowerCase() + str. slice(1);
    }

    console.log(lowercaseFirstletter("Hello World"));

    //Find Average//

    function findAverage(arr){
        let sum = 0;
        for( let num of arr){
            sum += num;
        }
        return sum / arr.length;
    }
     console.log(findAverage([10, 20, 30, 40, 50]));

    //Is Leap Year//

    function isLeapYear(year){
        if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){
            return false;
        }
    }
     console.log(isLeapYear(2024));
    
    
    
    
    