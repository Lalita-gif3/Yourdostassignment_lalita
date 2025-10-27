''' Approach Explanation
My solution uses an optimized single-pass approach to find the second largest unique number in O(n) time complexity.

1-) Algorithm Steps:
i. Remove Duplicates: Convert the array to a set to eliminate duplicate values


unique_nums = set(arr)
ii. Early Exit Check: If there are fewer than 2 unique numbers, return -1 immediately


if len(unique_nums) < 2:
    return -1
iii. Single Pass Tracking: Use two variables to track the largest and second largest numbers

Initialize both to negative infinity

Iterate through unique numbers

Update tracking variables based on comparisons

Return Result: Return the second largest if found, otherwise -1

2-) Time & Space Complexity:
Time Complexity: O(n)

Creating set: O(n)

Single pass through unique elements: O(n) in worst case

Overall: O(n)

Space Complexity: O(n)

Storing unique elements in a set

4-) Algorithm Logic:

first = second = float('-inf')  # Initialize trackers

for num in unique_nums:
    if num > first:
        # New largest found, demote current largest to second
        second = first
        first = num
    elif first > num > second:
        # New second largest found (between first and current second)
        second = num


5-) Step-by-Step Example:
Input: [3, 5, 2, 5, 6, 6, 1]

Remove duplicates: {1, 2, 3, 5, 6}

Initialize: first = -∞, second = -∞

Process numbers:

Process 1: 1 > -∞ → first=1, second=-∞

Process 2: 2 > 1 → first=2, second=1

Process 3: 3 > 2 → first=3, second=2

Process 5: 5 > 3 → first=5, second=3

Process 6: 6 > 5 → first=6, second=5

Return: 5'''


def second_largest_unique(arr):
    unique_nums = set(arr)
    if len(unique_nums) < 2:
        return -1  # No second largest exists

    first = second = float('-inf')
    for num in unique_nums:
        if num > first:
            second = first
            first = num
        elif first > num > second:
            second = num

    return second if second != float('-inf') else -1


# Test cases
if __name__ == "__main__":
    test_cases = [
        [3, 5, 2, 5, 6, 6, 1],  # Expected: 5
        [7, 7, 7],              # Expected: -1
        [1, 2, 3, 4, 5],        # Expected: 4
        [5],                    # Expected: -1
        [10, 10, 9, 8]          # Expected: 9
    ]

    for test_case in test_cases:
        result = second_largest_unique(test_case)
        print(f"Input: {test_case}")
        print(f"Output: {result}")
        print("-" * 20)
