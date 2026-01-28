package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.BeneficiaryRequest;
import com.shankar.usermanagement.entity.Beneficiary;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.repository.BeneficiaryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service for Beneficiary operations.
 */
@Service
@Transactional
public class BeneficiaryService {

    private final BeneficiaryRepository beneficiaryRepository;
    private final CustomerService customerService;

    public BeneficiaryService(BeneficiaryRepository beneficiaryRepository, CustomerService customerService) {
        this.beneficiaryRepository = beneficiaryRepository;
        this.customerService = customerService;
    }

    @Transactional(readOnly = true)
    public List<Beneficiary> getBeneficiaries(String customerId) {
        return beneficiaryRepository.findActiveByCustomerId(customerId);
    }

    @Transactional(readOnly = true)
    public Optional<Beneficiary> getBeneficiaryById(Long id) {
        return beneficiaryRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<Beneficiary> getBeneficiaryById(Long id, Customer customer) {
        return beneficiaryRepository.findByIdAndCustomer(id, customer);
    }

    @Transactional(readOnly = true)
    public List<Beneficiary> searchBeneficiaries(String customerId, String searchTerm) {
        return beneficiaryRepository.searchByName(customerId, searchTerm);
    }

    public Beneficiary addBeneficiary(Customer customer, BeneficiaryRequest request) {
        // Check if already exists
        if (beneficiaryRepository.existsByCustomerAndAccountNumber(customer, request.accountNumber())) {
            throw new IllegalArgumentException("Beneficiary with this account number already exists");
        }

        Beneficiary beneficiary = Beneficiary.builder()
            .customer(customer)
            .beneficiaryName(request.beneficiaryName())
            .nickName(request.nickName())
            .accountNumber(request.accountNumber())
            .ifscCode(request.ifscCode().toUpperCase())
            .bankName(request.bankName())
            .branchName(request.branchName())
            .mobileNumber(request.mobileNumber())
            .email(request.email())
            .build();

        // Auto-verify for demo purposes (in production, would require OTP/cooling period)
        beneficiary.setVerified(true);

        return beneficiaryRepository.save(beneficiary);
    }

    public Beneficiary updateBeneficiary(Beneficiary beneficiary, String nickName, 
                                          String mobileNumber, String email) {
        if (nickName != null) {
            beneficiary.setNickName(nickName);
        }
        if (mobileNumber != null) {
            beneficiary.setMobileNumber(mobileNumber);
        }
        if (email != null) {
            beneficiary.setEmail(email);
        }
        return beneficiaryRepository.save(beneficiary);
    }

    public void deleteBeneficiary(Beneficiary beneficiary) {
        beneficiary.setActive(false);
        beneficiaryRepository.save(beneficiary);
    }

    public void verifyBeneficiary(Beneficiary beneficiary) {
        beneficiary.setVerified(true);
        beneficiaryRepository.save(beneficiary);
    }

    @Transactional(readOnly = true)
    public List<Beneficiary> getVerifiedBeneficiaries(Customer customer) {
        return beneficiaryRepository.findVerifiedBeneficiaries(customer);
    }
}
