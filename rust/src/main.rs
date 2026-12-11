// Minimal example: read a number from the user and check if it's odd or even.
use std::io;

fn main() {
    let mut input = String::new();
    println!("Enter a number:");
    io::stdin().read_line(&mut input).expect("Failed to read line");
    let x: i32 = input.trim().parse().expect("Please enter a valid integer");

    if x % 2 == 0 {
        println!("{} is even.", x);
    } else {
        println!("{} is odd.", x);
    }
}
