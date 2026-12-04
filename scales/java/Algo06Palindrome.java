public class Algo06Palindrome {
    public static void main(String[] args) {
        String word = "Kayak";
        String lower = word.toLowerCase();
        String reversed = new StringBuilder(lower).reverse().toString();
        boolean isPalindrome = lower.equals(reversed);
        System.out.println(word + " → " + isPalindrome);
    }
}
