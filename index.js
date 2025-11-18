Algorithm SumOfDistinctElements
Input: set1[], set2[]
Output: sum of distinct elements

Initialize sum = 0

// Add elements from set1 that are not in set2
For each element x in set1
    If x is NOT in set2
        sum = sum + x
    End If
End For

// Add elements from set2 that are not in set1
For each element y in set2
    If y is NOT in set1
        sum = sum + y
    End If
End For

Print sum
End Algorithm

// Problem 2

Procedure dot_product(v1[], v2[], ps)
    Initialize ps = 0
    For i from 0 to length of v1 - 1
        ps = ps + (v1[i] * v2[i])
    End For
End Procedure

Algorithm CheckOrthogonalVectors
Input: n pairs of vectors
Output: For each pair, whether vectors are orthogonal

For each pair of vectors v1[], v2[]
    Call dot_product(v1, v2, ps)
    If ps = 0
        Print "Vectors are orthogonal"
    Else
        Print "Vectors are NOT orthogonal"
    End If
End For
End Algorithm